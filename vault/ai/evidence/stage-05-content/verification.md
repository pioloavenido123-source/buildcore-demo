# About / Contact verification — T-07

Development-feedback evidence in shared checkout `/home/cmark/projects/piolo-portfolio`,
2026-12-30. This does not replace independent frozen-candidate or visual review.

## Commands

All four commands ran separately and exited 0:

```text
pnpm typecheck
> tsc --noEmit
(no errors)

pnpm lint
> eslint .
(no errors)

pnpm build
✓ 55 modules transformed.
dist/assets/index-BmAdJ11L.js 320.74 kB │ gzip: 98.53 kB
✓ built in 1.00s

pnpm check:adr
1 ADRs checked, 0 violations
```

```text
env -u DISPLAY -u WAYLAND_DISPLAY PLAYWRIGHT_BROWSERS_PATH=/home/cmark/.cache/ms-playwright node vault/ai/evidence/stage-05-content/verify-contact.cjs
PASS desktop 1440x900: About; empty/required/format/valid/reset/clear; keyboard focus; no overflow; 0 submit requests; unchanged cookies/localStorage/IndexedDB/sessionStorage; 0 browser errors
PASS mobile 390x844: About; empty/required/format/valid/reset/clear; keyboard focus; no overflow; 0 submit requests; unchanged cookies/localStorage/IndexedDB/sessionStorage; 0 browser errors
```

Browser isolation: installed project Playwright 1.61.1; explicit
`chromium.launch({ headless: true })`; fresh test-owned context per viewport;
DISPLAY/WAYLAND_DISPLAY removed; no existing profile, desktop or CDP attachment.
Only fictional `Alex Example`, `alex@example.com` and a fabricated brief were entered.
State comparison includes cookies, localStorage, IndexedDB and sessionStorage.
Every request after initial Contact load is observed; none occurred during interaction.
No console errors, page errors or failed requests were observed.

`pnpm dev:status`: `http://127.0.0.1:5190/ (pid 338177)`.
`pnpm dev:errors`: exit 0, no error lines. Server remains running.

## Visual inspection

All screenshots were opened and visually inspected. Responsive typography, field
labels/errors, focus rings, acknowledgement and reset remain legible without overflow.
The About full-page captures also cover the fictional story, process, team and final CTA.
No images were added to the pages.

Each file is under `/home/cmark/projects/piolo-portfolio/vault/ai/evidence/stage-05-content/`.

| File | Pixels | Bytes |
|---|---|---|
| desktop-about.png | 1440×900 | 100230 |
| desktop-about-full.png | 1440×2996 | 268210 |
| desktop-contact-empty.png | 1440×900 | 95140 |
| desktop-contact-required.png | 1440×900 | 99960 |
| desktop-contact-invalid-email.png | 1440×900 | 85434 |
| desktop-contact-acknowledgement.png | 1440×900 | 95690 |
| desktop-contact-reset.png | 1440×900 | 93566 |
| mobile-about.png | 390×844 | 48523 |
| mobile-about-full.png | 390×4298 | 227142 |
| mobile-contact-empty.png | 390×844 | 51745 |
| mobile-contact-required.png | 390×844 | 41571 |
| mobile-contact-invalid-email.png | 390×844 | 38670 |
| mobile-contact-acknowledgement.png | 390×844 | 45206 |
| mobile-contact-reset.png | 390×844 | 38212 |

## Run history / limitations

- Initial focus selector matched both main and confirmation; narrowed to the confirmation div.
- Next run passed desktop but the shared server stopped during mobile; restarted using `pnpm dev:up`.
- Subsequent complete runs passed both viewports. No failing assertion was removed.
- Full-page captures of scrolled Contact painted an offscreen fixed skip link into the
  expanded image. Real viewport geometry confirms it is above the viewport, not visible;
  exact-size viewport screenshots are retained, and this geometry is asserted at each shot.
- Optional graph refresh failed with `ModuleNotFoundError: No module named 'graphify'`.
- No shared files, project tests, dependencies or infrastructure were changed.
- Coordinator owns independent review and final task movement from backlog to done.
