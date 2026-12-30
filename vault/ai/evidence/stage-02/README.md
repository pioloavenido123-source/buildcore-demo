# Stage-2 Visual Evidence

Taken 2026-12-30 by the Stage-2 worker against the dev server at `http://127.0.0.1:5190` (`pnpm dev:up`). This directory supersedes nothing — it adds to the Stage-1 set in `../stage-01/`.

## Files

| File | Route / viewport | Size |
|------|------------------|------|
| `home-desktop.png` | `/` at 1440×900 | ~1.4 MB |
| `home-mobile.png` | `/` at 390×844 | ~700 kB |

Both screenshots are full-page captures of the finished Stage-2 home composition: hero (carbon + photo), featured work (3 sample-project cards), numbers strip (concrete), how-we-work (carbon), services teaser (carbon + photo), estimator teaser (concrete + photo), and final CTA (carbon). Persistent chrome (`DemoDisclosure` · `Header` · `Footer`) is mounted by the root layout and renders above and below the page.

## Provenance

- **Tool:** `playwright` (project-pinned `@playwright/test@1.61.1`), invoked via `.tmp-screenshot-home.mjs` (one-off script, removed after this wave).
- **Browser:** chromium-1228 from `PLAYWRIGHT_BROWSERS_PATH=/home/cmark/.cache/ms-playwright` (cached on this host; matched the local playwright pin).
- **Launch:** `chromium.launch({ headless: true })` — explicit headless per `browser-isolation.standard[all]`. This host is headless (no display) — the user's desktop was never touched.
- **Contexts:** fresh test-owned context per viewport (no owner profile, no CDP attach). Two contexts total — desktop and mobile — each closed before the next was opened.
- **Lazy loading:** before each full-page screenshot the script scrolled every section into view (`Premium buildings`, `Sample projects`, `Two decades`, `Design discipline`, `From ground-break`, `An illustrative budget`, `Start with a brief`) so every `loading="lazy"` image decoded before capture.
- **Errors during capture:** none (`page.on('console')` + `page.on('pageerror')` both empty for both viewports).

## What the screenshots show

- **Hero (desktop):** Tall display headline "Premium buildings, sourced and built with intent." in the Archivo Variable family on carbon `#171717`, with orange eyebrow "AUSTIN · GENERAL CONTRACTING · DEMO BRAND", concrete subhead, two CTAs (orange primary "View sample projects", ghost "Try the estimator"), and a tall portrait of a concrete-clad building with an attribution caption ("Photo: Amir Arsalan Shamsabadi · Unsplash License · Stock imagery, not a Buildcore build.").
- **Hero (mobile):** Headline reflows to a tighter leading at 390 px; eyebrow, subhead and CTAs wrap naturally; the hero image moves below the headline (single-column on mobile).
- **Featured work:** 3 sample-project cards in a row at desktop, stacked at mobile. Each card carries its `sampleLabel` ("Sample Project") drawn from the data record, the fictional location in tracked-uppercase muted text, the title in display-bold concrete, and a body summary that says explicitly the record is sample content.
- **Numbers strip:** concrete surface, 4 stats (22 / 41 / 12 / 680k) in display-bold; the section eyebrow says "Illustrative" so the figures don't claim business outcomes.
- **How we work:** 3 numbered items (01 / 02 / 03) on carbon. Numbers in orange, titles in display-bold concrete, bodies in ink-muted.
- **Services teaser:** "From ground-break to punch-list." with a courtyard photo on the right and an attribution caption. The "EXPLORE SERVICES" ghost button routes to `/services` (Stage 4 stub).
- **Estimator teaser:** concrete surface, full-bleed plaza photo on the left, "An illustrative budget, in under a minute." headline with the "illustrative only — not a quote" disclaimer rendered inline. The "OPEN THE ESTIMATOR" onLight button routes to `/estimator` (Stage 4 stub).
- **Final CTA:** centered "Start with a brief." with the primary orange CTA, plus a tracked-uppercase link to the About page (Stage 5 stub).
- **Persistent chrome:** `Portfolio Demo — Buildcore is a fictional company created by Piolo.` banner at the top of every screenshot. `BUILDCORE` wordmark + 5 nav links in the header. Fictional-company notice + sample/illustrative labelling + fictional contact in the footer.

## Imagery-labeling rule (coordinator constraint, 2026-12-30)

Every photo on this page is licensed stock photography captioned as such. The hero caption explicitly says "Stock imagery, not a Buildcore build." Sample-project covers carry alt text that names the imagery as "illustrative stock cover for a Sample Project record." The services and estimator photo captions credit the Unsplash photographer by handle. No caption or alt text claims any building shown was built by Buildcore. The `Sample Project` label is rendered from data (invariant T3) on every card.

## Verification gap (recorded)

The second-level vision review (a vision-capable `pipeline/ux-architect`-style review) on these screenshots is performed by the same Stage-2 worker in this session, since the worker model has image input. The review verdict is recorded in the Stage-2 worker's completion report, not here. Stage-1 screenshots at `../stage-01/` are reviewed alongside these as part of the same pass — Stage-2 visual claims now build on a reviewed baseline.
