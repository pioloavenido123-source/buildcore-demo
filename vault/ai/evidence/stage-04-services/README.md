# Services — worker evidence

Implementation: `d1e6631` on base `6338522`.

## Commands and results

Run separately, all exit 0:

- `pnpm typecheck`: `tsc --noEmit`, no errors.
- `pnpm lint`: `eslint .`, no errors.
- `pnpm build`: `55 modules transformed`, `built in 957ms`.
- `pnpm check:adr`: `1 ADRs checked, 0 violations`.
- `pnpm dev:errors`: no error lines.

Runtime: `http://127.0.0.1:5190/`, shared dev server; not stopped by this worker.
Fresh browser contexts loaded `/services` directly with no saved state.

## Browser invocation / provenance

```sh
env -u DISPLAY -u WAYLAND_DISPLAY \
  PLAYWRIGHT_BROWSERS_PATH=/home/cmark/.cache/ms-playwright \
  node vault/ai/evidence/stage-04-services/verify.cjs
```

Uses the installed project Playwright package with explicit
`chromium.launch({ headless: true })`, one new test-owned context per viewport,
and closes contexts and browser handles. No desktop, persistent profile or CDP.

Final output, exit 0:

```text
PASS: desktop/mobile, all five page links, four keyboard FAQs, disclosures, images, no overflow or browser errors
```

Five links: illustrative-budget CTA → `/estimator`; in-page scope anchor;
sample-project CTA → `/projects`; estimator CTA → `/estimator`;
demo-enquiry CTA → `/contact`. Native FAQ summaries toggled with Enter.
Results are also recorded in `browser-results.json`.

All ten PNGs inspected using image-read tools. Desktop has aligned editorial
columns; mobile stacks cleanly with readable type and no clipped buttons.
Process screenshot uses a viewport capture because an oversized element
screenshot exposed an offscreen fixed skip-link outside the real viewport.

## Retry disclosure / environment limitations

- Initial browser script navigated away from `/projects` before its images loaded,
  causing three aborted requests. Added load-state settling before navigating back;
  the final run preserves the failed-request assertion and passes.
- Another worker's smoke lifecycle briefly stopped the shared server during a run
  (`ERR_CONNECTION_REFUSED`). After its server restart, the complete browser run passed.
- Commit initially encountered another worker's occupied index / active lock.
  No lock removal or unstaging occurred. The implementation was committed only
  after the index was empty. A later evidence-commit race occurred: the index
  listed only services files immediately before `git commit`, but another worker
  staged estimator evidence during the hook. Commit `59e82f7` therefore includes
  estimator evidence and its T-06 task record as well as this task's evidence.
  No shared history was rewritten; coordinator must review the mixed commit.
- Required graph refresh attempted; unavailable here:
  `ModuleNotFoundError: No module named 'graphify'`. No graph directory exists.
- This is worker development evidence, not whole-site acceptance. Coordinator
  independent visual review and integrated verification remain required.
