# Stage 3 — Projects implementation evidence

## Scope and implementation

Base supplied by dispatch: `d890bdb`. Shared main checkout:
`/home/cmark/projects/piolo-portfolio`; no worktree or branch created.

- `5ca0df2`: complete typed sample briefs and filterable project collection.
- `3599876`: detail narratives, specifications and interactive reference galleries.
- Final visual refinement reduces the desktop collection title to two balanced
  lines and records evidence/task status.
- Three stable sample slugs: `cedar-ridge-residence`,
  `meridian-warehouse-loft`, `north-lamar-studio`.
- No shared components, global styles, homepage, dependencies, estimator or test
  directories were modified by this worker. Other workers' commits are interleaved.

## Verification results

Each required project command ran separately:

| Command | Exit | Actual short output | Full output |
|---|---:|---|---|
| `pnpm typecheck` | 0 | `tsc --noEmit` — no errors | `typecheck.log` |
| `pnpm lint` | 0 | `eslint .` — no errors | `lint.log` |
| `pnpm build` | 0 | `55 modules transformed`; `built in 899ms` | `build.log` |
| `pnpm check:adr` | 0 | `1 ADRs checked, 0 violations` | `check-adr.log` |
| `pnpm test:smoke` | 0 | `1 passed (6.0s)` | `smoke.log` |

Browser command (exit 0):

```sh
env -u DISPLAY -u WAYLAND_DISPLAY \
  PLAYWRIGHT_BROWSERS_PATH=/home/cmark/.cache/ms-playwright \
  node vault/ai/evidence/stage-03/verify-projects.mjs
```

Actual output:

```text
PASS desktop: category/search/empty reset, 3 project links and refreshes, keyboard gallery, next-project state reset, 404, labels, images, overflow
PASS mobile: category/search/empty reset, 3 project links and refreshes, keyboard gallery, next-project state reset, 404, labels, images, overflow
PASS: zero console errors, page errors or failed requests
```

The final strict browser command passed twice (second capture adds specification
and narrative screenshots). Earlier development captures failed: the harness
reloaded with lazy assets in flight, and concurrent source edits triggered Vite
reloads, including a detached DOM node during image inspection. These failures
are retained in `browser-*-failure.log`, `browser-concurrent-reload.log`,
`browser-abort-diagnostic.log` and `browser-hmr-detachment.log`. This is not
first-attempt-clean or frozen-candidate acceptance.

## Browser isolation and live loop

- Installed project `@playwright/test` 1.61.1; script explicitly calls
  `chromium.launch({ headless: true })`, then `browser.newContext({ viewport,
  reducedMotion: 'reduce' })` for fresh test-owned desktop/mobile contexts.
- `DISPLAY` and `WAYLAND_DISPLAY` removed from browser invocation. No owner
  profile, desktop, extension, CDP connection or persistent browser used.
- Initial `pnpm dev:status` was down; worker started server PID 319322.
- Required cold smoke legitimately restarted that worker-owned server and passed.
- A later `pnpm preview` attempt failed with `Port 5190 is already in use`;
  another worker had restarted the dev server. No process was killed to obtain
  the port. Final browser evidence is against the warm dev server, not preview.
- Last `pnpm dev:status`: `http://127.0.0.1:5190/ (pid 338177)`.
- Last `pnpm dev:errors`: empty, exit 0.
- Listing and detail HTTP probes returned 200. All three direct slug refreshes,
  empty-filter state and invalid-slug UI were verified in Chromium.
- Existing smoke uses `playwright.config.ts` with explicit `headless: true`,
  Chromium and a cold-start local server. No real data, external services,
  database or background job runner exists in this project.

## Screenshot evidence and worker assessment

All screenshots are under:
`/home/cmark/projects/piolo-portfolio/vault/ai/evidence/stage-03/`.
Exact `ls -la` output and nonzero sizes are in `screenshots.txt`.

- Desktop 1440×900: listing, collection, filtered, empty, all three detail
  covers, specification/story spread, selected gallery and invalid slug.
- Mobile 390×844: same plus a separate narrative close-up.
- Inspected the actual PNGs. Desktop title is balanced over two lines; the
  collection has aligned photographic tiles and visible sample labels.
  Mobile filters wrap without clipping; the empty state keeps its reset action
  visible; detail headings wrap naturally and cover crops preserve architecture.
- Concrete specification/story sections have readable measure and clear hierarchy.
  The mobile gallery's selected thumbnail has both text and a visible orange
  border; caption and reference disclaimer remain legible. The existing 404
  retains demo chrome and an obvious recovery link.
- Automated checks found no horizontal overflow or broken main-content images.
- Independent final visual review and frozen-checkout acceptance remain the
  coordinator's responsibility.

## Technical DoD Results

### Code
- [x] All five required commands exit 0 (actual output above and logs alongside).
- [x] Only project-specific source, evidence and T-03/T-04 records changed by
  this worker; no shared-file changes or other workers' work staged.

### Functional
- [x] Category/search/empty reset, sample-card navigation and exact record titles.
- [x] Three direct detail refreshes, fictional specifications/narratives,
  keyboard-operable gallery and next-project selection reset.
- [x] Invalid slug renders existing NotFoundPage and recovery navigation works.
- [x] Demo/sample/reference labels, image loading, console and overflow checks.
- [x] Desktop/mobile worker screenshot inspection; independent acceptance pending.

## Non-blocking flags

- T-04 explicitly asks for existing NotFoundPage reuse. The detail imports that
  page rather than duplicating the 404 or modifying an out-of-scope shared
  module. This is a small exception to ADR-001's pages-never-import-pages rule,
  flagged for coordinator architecture judgment.
- Required graph refresh command was attempted but unavailable:
  `ModuleNotFoundError: No module named 'graphify'`. No graph files were created.
- No push, credentials, infrastructure changes, deployment, new imagery or
  external requests were introduced. No whole-site completion is claimed.
