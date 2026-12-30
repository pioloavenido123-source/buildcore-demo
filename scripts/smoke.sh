#!/usr/bin/env bash
# Cold-start smoke runner (T-13): genuinely cold dev server, then the Playwright
# human-path spec, then the server goes down again. Exit code = spec exit code.
set -u

cd "$(dirname "$0")/.." || exit 2

# Cold start: any previous server down, then a fresh `dev:up` (which waits for
# the HTTP health probe before returning).
bash scripts/dev.sh down >/dev/null 2>&1 || true
if ! bash scripts/dev.sh up; then
  echo "smoke: dev server failed cold start — check 'pnpm dev:logs'" >&2
  exit 1
fi

pnpm exec playwright test
rc=$?

# Leave clean state either way.
bash scripts/dev.sh down >/dev/null 2>&1 || true
exit "$rc"
