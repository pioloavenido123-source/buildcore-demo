#!/usr/bin/env bash
# Dev-loop verbs for the Buildcore demo — up | status | logs | errors | down.
# Contract (dev-loop.standard): one fixed log path (.dev/server.log), one PID file
# (.dev/server.pid), idempotent up, HTTP health probe, error scan since last mark.
#
# The port is fixed by ADR-001 (127.0.0.1:5190, strictPort) — 5173/5174 belong to
# another project on this host. `pnpm dev` remains the foreground command; this
# script only manages the backgrounded loop.
set -u

cd "$(dirname "$0")/.." || exit 2

HOST="${HOST:-127.0.0.1}"
PORT="${PORT:-5190}"
URL="http://${HOST}:${PORT}/"
DEV_DIR=".dev"
LOG="$DEV_DIR/server.log"
PID_FILE="$DEV_DIR/server.pid"
MARK_FILE="$DEV_DIR/errors.mark"

probe() {
  curl -fsS -o /dev/null "$URL" 2>/dev/null
}

server_pid() {
  [ -f "$PID_FILE" ] && cat "$PID_FILE" 2>/dev/null
}

case "${1:-}" in
  up)
    mkdir -p "$DEV_DIR"
    # Idempotent: already healthy → just report.
    if probe; then
      echo "$URL (already running, pid $(server_pid || echo '?'))"
      exit 0
    fi
    # Process alive but not answering → do not pile up a second server on the pinned port.
    pid="$(server_pid || true)"
    if [ -n "${pid:-}" ] && kill -0 "$pid" 2>/dev/null; then
      echo "dev server process $pid is running but not answering — check 'pnpm dev:logs'" >&2
      exit 1
    fi
    rm -f "$PID_FILE"
    # Fresh run = fresh error baseline.
    : > "$LOG"
    rm -f "$MARK_FILE"
    nohup ./node_modules/.bin/vite >>"$LOG" 2>&1 &
    echo $! > "$PID_FILE"
    for _ in $(seq 1 60); do
      if probe; then
        echo "$URL (pid $(cat "$PID_FILE"))"
        exit 0
      fi
      sleep 0.5
    done
    echo "dev server failed to answer within 30s — last log lines:" >&2
    tail -n 20 "$LOG" >&2
    exit 1
    ;;

  status)
    if probe; then
      echo "$URL (pid $(server_pid || echo '?'))"
      exit 0
    fi
    echo "down (no server answering at $URL)"
    exit 1
    ;;

  logs)
    n=80
    if [ "${2:-}" = "-n" ] && [ -n "${3:-}" ]; then
      n="$3"
    fi
    [ -f "$LOG" ] && tail -n "$n" "$LOG"
    exit 0
    ;;

  errors)
    if [ ! -f "$LOG" ]; then
      # `--mark` must work even before the first run.
      if [ "${2:-}" = "--mark" ]; then
        echo 0 > "$MARK_FILE"
      fi
      exit 0
    fi
    size="$(wc -c <"$LOG")"
    if [ "${2:-}" = "--mark" ]; then
      echo "$size" > "$MARK_FILE"
      exit 0
    fi
    offset=0
    [ -f "$MARK_FILE" ] && offset="$(cat "$MARK_FILE" 2>/dev/null || echo 0)"
    # Log truncated underneath us (e.g. manual restart) → scan the whole file.
    [ "$offset" -gt "$size" ] && offset=0
    if tail -c +"$((offset + 1))" "$LOG" | grep -aEin 'error|failed|uncaught|unhandled|exception'; then
      echo "(errors since last mark — run 'pnpm dev:logs' for context)" >&2
      exit 1
    fi
    exit 0
    ;;

  down)
    pid="$(server_pid || true)"
    if [ -z "${pid:-}" ]; then
      echo "already down (no pid file)"
      exit 0
    fi
    if kill -0 "$pid" 2>/dev/null; then
      kill "$pid" 2>/dev/null
      for _ in $(seq 1 20); do
        kill -0 "$pid" 2>/dev/null || break
        sleep 0.25
      done
      if kill -0 "$pid" 2>/dev/null; then
        kill -9 "$pid" 2>/dev/null
      fi
    fi
    rm -f "$PID_FILE"
    echo "down"
    exit 0
    ;;

  *)
    echo "usage: bash scripts/dev.sh {up|status|logs [-n N]|errors [--mark]|down}" >&2
    exit 2
    ;;
esac
