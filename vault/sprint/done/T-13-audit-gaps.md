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

---

## Changes

- `lefthook.yml` — pre-commit gate: staged-file `eslint {staged_files}` (glob `*.{js,mjs,cjs,ts,tsx}`) + full `pnpm typecheck`. Fleet rule honored: staged-file lint + typecheck, never full suites. Stage 4 will extend with `test:unit` when the estimator introduces unit tests.
- `package.json` — `prepare: lefthook install` (clean checkout gets the hook on `pnpm install`), `test:smoke: bash scripts/smoke.sh`, `pnpm.onlyBuiltDependencies += lefthook`; dev deps added: `@playwright/test@1.61.1` (exact pin — matches host chromium-1228 cache), `lefthook@2.3.3`.
- `playwright.config.ts` — chromium, explicit headless (browser-isolation), baseURL `127.0.0.1:5190` (ADR-001 pinned port).
- `tests/smoke/cold-start.spec.ts` — cold-start human path: `/` renders non-dismissible DemoDisclosure (exact transparency text), header wordmark, footer fictional notice, exactly one h1; clicks all 5 nav links to rendered routes with chrome persisting; asserts zero console/page errors.
- `scripts/smoke.sh` — genuinely cold each run: `dev.sh down` → `dev.sh up` (waits on health probe) → `playwright test` → `dev.sh down`; propagates spec exit code.
- `tsconfig.json` — include extended to `playwright.config.ts` + `tests` so `tsc --noEmit` typechecks the smoke harness too.
- `.gitignore` — `test-results/`, `playwright-report/`.

Commit: `807475c chore(dev): T-13 close dev-setup-audit gaps — lefthook pre-commit gate + cold-start playwright smoke (test:smoke)`

## Verification (audit evidence, 2026-12-30)

```
PASS  lsp            opencode.json enables LSP
PASS  lsp-ts-root     typescript resolves from repo root
PASS  lint            real linter configured (1 config file(s))
PASS  hooks          lefthook.yml installed
PASS  dev-loop       dev:up|status|logs|errors|down present
PASS  dev-log-ignored .dev/ is git-ignored
PASS  e2e-smoke      playwright config + test:smoke script
PASS  root-junk      repo root clean
PASS  worktree-claygo no removable linked worktrees

piolo-portfolio: 9 pass, 0 gap, 0 waived
```

(test-db check self-skips: no database in this project — recorded at Stage 1.)

Command results: `pnpm typecheck` exit 0 · `pnpm lint` exit 0 · `pnpm build` exit 0 (262.77 kB / 83.36 kB gzip JS) · `pnpm check:adr` 1 ADRs checked, 0 violations · `pnpm test:smoke` 1 passed, exit 0 (verified twice, with and without `PLAYWRIGHT_BROWSERS_PATH` — default cache path resolves on a clean checkout).
