# Stage-1 Visual Evidence

Taken 2026-12-30 by the foundation orchestrator against the dev server at `http://127.0.0.1:5190` (`pnpm dev:up`).

| File | Route / viewport | Size |
|------|------------------|------|
| `home-desktop.png` | `/` at 1440×900 | 84,489 B |
| `home-mobile.png` | `/` at 390×844 | 63,516 B |
| `projects-stub-desktop.png` | `/projects` at 1440×900 | 58,270 B |
| `estimator-stub-mobile.png` | `/estimator` at 390×844 | 48,973 B |

**Isolation provenance** (browser-isolation.standard): global `playwright` 1.61.1, chromium build 1228 (`PLAYWRIGHT_BROWSERS_PATH=/home/cmark/.cache/ms-playwright`), `chromium.launch({ headless: true })` — explicit headless — fresh test-owned browser context per viewport, no owner profile, no CDP attach; this host is headless, no desktop involved.

**Independent machine verification** (same session): 41/41 DOM/computed-style assertions passed across the four runs — body carbon `rgb(23,23,23)`, disclosure rendered at `top=0px` spanning full viewport width on both viewports, BUILDCORE wordmark, 6 nav links all to existing routes, footer fictional notice, exactly one `h1`, no horizontal overflow at 390px, orange accent computed `rgb(245,99,34)`, stub pages honestly labeled as stage placeholders, zero console/page errors.

**Verification gap (explicit):** pixel-level vision review was NOT performed in the session that produced this evidence — the orchestrator model has no image input, and the second-level `pipeline/ux-architect` dispatch was permission-denied for that session. The coordinator should run the vision pass against these four files before Stage-2 visual claims build on them.
