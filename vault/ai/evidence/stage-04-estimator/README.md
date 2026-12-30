# Estimator verification

Worker development feedback, not frozen whole-site release acceptance.
Core `9f1adc7`, page `6338522`, browser run with those sources unchanged.

## Commands

All commands run separately, exit 0:
- `node --test tests/unit/estimator.test.mjs`: 66 tests, 66 pass, 0 fail.
- `pnpm typecheck`: no errors.
- `pnpm lint`: no errors.
- `pnpm build`: 55 modules transformed; built in 2.58s.
- `pnpm check:adr`: 1 ADRs checked, 0 violations.

Full command output: `unit.log`, `typecheck.log`, `lint.log`, `build.log`,
`adr.log`. Browser output: `browser.log`, `browser-results.json`.
Tests and contract unchanged.

## Browser isolation and results

Invocation:
```
env -u DISPLAY -u WAYLAND_DISPLAY PLAYWRIGHT_BROWSERS_PATH=/home/cmark/.cache/ms-playwright node vault/ai/evidence/stage-04-estimator/verify.mjs
```
Project Playwright 1.61.1; explicit `chromium.launch({ headless: true })`;
two fresh browser contexts, closed after testing. No desktop profile or
display. Desktop 1440×900 and mobile 390×844; six full-page screenshots.
Assertions cover fresh direct navigation, defaults, standard calculation,
commercial/signature calculation, changed-input invalidation, blank/99.99/
10000.01/-1/1e309 area, reset, fractional area rounding, keyboard submission,
tab order, zero browser errors, zero overflow, and empty local/session storage.
Result always renders with the non-dismissible illustrative disclaimer.

Screenshot review: readable controls, figures, breakdown, exclusions, errors,
and assumption columns; mobile stacks cleanly. Full-page screenshots align
the viewport to the header before capture to avoid offscreen fixed skip-link
compositing artifacts. No DOM/style mutation or hidden UI for screenshots.

Live route `GET /estimator` returned 200. Shared dev server left running at
http://127.0.0.1:5190/ (last observed PID 338177). `pnpm dev:errors`: no errors.
No cold server restart performed: another worker owns the shared server.
Fresh no-storage contexts establish the estimator's cold user state.

## Handoff notes

Coordinator owns independent visual review and acceptance. Task remains review,
not claimed as whole-site complete. No push, infrastructure change, or deploy.
Graph rebuild attempted, unavailable: `ModuleNotFoundError: No module named 'graphify'`.

Shared-index concurrency: services worker's `59e82f7` committed already-staged
estimator screenshots, browser script/results and task record alongside services
evidence before the estimator evidence commit could run. Estimator source
commits remain scoped; no history rewrite attempted. This record/log commit
uses explicit `git commit --only` paths to avoid unrelated staged work.
