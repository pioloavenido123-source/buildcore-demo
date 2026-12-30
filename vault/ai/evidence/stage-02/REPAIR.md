# Homepage acceptance repairs — 2026-12-30

Scope: homepage copy, persistent skip link, header target sizing and hero spacing.
No images, provenance records, project content or estimator implementation changed.

## Browser provenance

- Local URL: http://127.0.0.1:5190/
- Playwright 1.61.1, Chromium; explicit `chromium.launch({headless:true})`.
- Invocation: `env -u DISPLAY -u WAYLAND_DISPLAY PLAYWRIGHT_BROWSERS_PATH=/home/cmark/.cache/ms-playwright node --input-type=module`.
- Test-owned `browser.newContext()`, no persistent profile, desktop attachment or shared browser.
- Viewports: 1440×900 and 390×844.
- Each of six homepage images was scrolled into view and awaited with `HTMLImageElement.decode()` before full-page capture. Lazy loading was retained.
- Fonts awaited via `document.fonts.ready`. Screenshots returned to page top after image decoding.

## Observed checks

- First Tab exposes “Skip to main content”; Enter puts focus on `main#main-content`.
- Tab order: skip, home, Projects, Services, Estimator, About, Contact.
- All five primary links clicked to their expected paths at both viewports.
- Desktop nav target widths: 69, 72, 77, 56, 68 px; all heights 44 px.
- Mobile nav target widths approximately 71.6 px; all heights 44 px, in one dedicated row.
- Homepage document width does not exceed viewport width.
- Both desktop hero CTA bounds fit within the initial 900 px viewport.
- No visitor-facing Stage-number, placeholder, type-system or “write back” copy in homepage main.
- Full-page screenshots visually inspected: all six photos present, three Sample Project labels, Illustrative disclaimer, persistent demo disclosure and fictional footer retained.
- Viewport and mobile keyboard-focus screenshots inspected directly.

An initial navigation check collected aborted module requests while the shared development tree was changing. It failed its strict request-failure assertion and is **not counted as a clean pass**. A separate check awaited `networkidle` after each navigation and used fresh contexts per viewport: both viewports had zero request failures, zero console errors and zero page errors. This is shared-runtime development feedback, not frozen full-site acceptance.

## Commands

- `pnpm typecheck`: final exit 0, no errors.
- `pnpm lint`: exit 0, no errors.
- `pnpm build`: final exit 0; 56 modules transformed, built in 3.35 s.
- `pnpm check:adr`: exit 0, `1 ADRs checked, 0 violations`.
- `pnpm dev:status`: shared server http://127.0.0.1:5190/ (pid 319322).
- `pnpm dev:errors`: exit 0, no error lines after browser checks.
- `pnpm test:smoke`: deferred, not passed. Its runner stops/restarts the shared server, which other workers are using.
- Graph refresh command attempted; unavailable: `ModuleNotFoundError: No module named 'graphify'`. No ecosystem installation attempted.

The first typecheck/build attempts failed with TS5097 in the concurrently edited estimator module. That worker resolved it; the separate final invocations above passed.

## Screenshot files

All paths relative to `/home/cmark/projects/piolo-portfolio/vault/ai/evidence/stage-02/`:

| File | Bytes |
| --- | ---: |
| repair-desktop.png | 1457400 |
| repair-desktop-viewport.png | 292289 |
| repair-desktop-skip.png | 294825 |
| repair-mobile.png | 918129 |
| repair-mobile-viewport.png | 48691 |
| repair-mobile-skip.png | 49666 |

Independent homepage rereview remains coordinator-owned. These checks do not claim estimator, projects or full-site acceptance.
