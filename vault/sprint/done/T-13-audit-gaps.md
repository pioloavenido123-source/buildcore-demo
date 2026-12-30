---
id: T-13
title: Infra — close dev-setup-audit gaps (gates Stage 2)
stage: infra
status: backlog
---
# T-13 — Close dev-setup-audit gaps (must run before Stage 2 feature work)

Stage-1 audit (2026-12-30, `~/.config/opencode/scripts/dev-setup-audit.sh`): **6 pass, 3 gap, 0 waived** (test-DB check not applicable — no database).

Closed in-repo by the orchestrator at Stage 1: **lsp** — project-local `opencode.json` now sets `"lsp": true`.

Remaining gaps (from the audit's own fix lines):

1. **hooks** — no pre-commit hook config. Audit fix: `lefthook.yml` with pre-commit `typecheck` + `lint` (+ unit tests once Stage 4 introduces them). A no-new-dependency equivalent (plain staged-file lint hook) is acceptable if it enforces the same gate.
2. **e2e-smoke** — web app without a scripted human-path smoke test. Audit fix: `playwright.config` + one cold-start spec (fresh `dev:up` → `/` renders transparency chrome → zero console errors), runnable via `test:smoke`. Runtime deps stay playwright-free per project rules; a dev-only dependency for the smoke harness is the expected shape — decide in-task.

## Acceptance
- Re-run `bash ~/.config/opencode/scripts/dev-setup-audit.sh /home/cmark/projects/piolo-portfolio` → 0 GAP (or each remaining check waived via `.dev-audit-waive` with justification).
- Audit output evidence committed to the closing task in `vault/sprint/done/`.
