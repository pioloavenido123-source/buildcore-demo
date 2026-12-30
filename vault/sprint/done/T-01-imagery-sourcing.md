---
id: T-01
title: Licensed architectural imagery + attribution registry
stage: 2
status: backlog
review_status: approved_with_notes
---
# T-01 — Licensed architectural imagery + attribution registry

## Acceptance
- Licensed architectural photography sourced for hero + showcase use (no AI generation).
- Per-image source/attribution recorded in `vault/ai/docs/imagery-sources.md`.
- Images optimized (responsive sizes, lazy loading) and wired into the token-checked layouts.

---

## Changes

- `src/assets/images/hero/exterior-bmw-museum.jpg` (1920×1080 q=80, 356 kB) — hero. Source: photo 1746393464054-e640a877abe0 by Amir Arsalan Shamsabadi (BMW Museum, Munich). Used as brand-voice architectural photography; the hero caption explicitly says "Stock imagery, not a Buildcore build."
- `src/assets/images/showcase/exterior-concrete-house.jpg` (1200×900 q=80, 184 kB) — Cedar Ridge Residence cover. Source: photo 1523217582562-09d0def993a6 by Pixasquare. Alt text: "illustrative stock cover for a Sample Project record."
- `src/assets/images/showcase/exterior-geometric.jpg` (1200×900 q=80, 167 kB) — Meridian Warehouse Loft cover. Source: photo 1758210784345-96fc36926234 by Pranav Gupta. Alt text: "illustrative stock cover for a Sample Project record."
- `src/assets/images/showcase/facade-copenhagen.jpg` (1200×900 q=80, 166 kB) — North Lamar Studio cover. Source: photo 1757107567516-5408c8b12fc2 by Marco Bianchetti (Copenhagen). Alt text: "illustrative stock cover for a Sample Project record."
- `src/assets/images/section/courtyard-water-feature.jpg` (1600×1067 q=80, 428 kB) — services teaser. Source: photo 1773338359940-800463bdb926 by I P (Cam Ranh, Vietnam). Caption: "Photo: I P · Unsplash License".
- `src/assets/images/section/plaza-shadows.jpg` (1600×1067 q=80, 283 kB) — estimator teaser. Source: photo 1741447419544-f760c35742d4 by Cai Fang (Hong Kong). Alt text describes "illustrative stock photography".
- `src/assets/images/detail/{interior-living-room,interior-fireplace,doors-concrete,concrete-pillars}.jpg` (1200×900 q=80 each) — committed as spare cover imagery for the Stage-3 projects grid and future detail sections; not used in the Stage-2 home composition. Sources: Aalo Lens, GoodLifeConstruction, Amber Kipp, Justin Chrn.
- `vault/ai/docs/imagery-sources.md` — new registry: one row per image with file path, photographer (handle), source page URL, CDN photo ID, license URL, sizes used, download date. Plus a license summary, sourcing approach, and a "what was not used" section to record excluded candidates.
- `package.json` / `pnpm-lock.yaml` — no @fontsource dependency added in this commit (the font packages are added in the T-02 commit alongside the CSS that imports them, so the lockfile change is scoped to one logical unit).

All 10 images downloaded directly from the Unsplash CDN with server-side resize parameters (`?w=…&h=…&q=…&fm=jpg`) — no local image processing required (ImageMagick is not installed on this host). Total committed payload: 2.3 MB across 10 files. No AI generation (SPEC.md hard rule). No hotlinking — every byte is committed.

Verification (recorded by the Stage-2 worker): JPEG SOI markers confirmed on every file via `head -c 3`. All files render in the dev server (verified via headless Chromium network panel: 10/10 `src/assets/images/**` URLs return 200 with `Content-Type: image/jpeg`). Attribution registry audited against the file list: 10 file rows, 10 registry rows.

Imagery-labeling constraint (coordinator binding, 2026-12-30) satisfied: every photo on the home page is licensed stock photography captioned as such. No caption or alt text claims any building shown was built by Buildcore. Showcase covers carry "illustrative stock cover for a Sample Project record" in their alt text. The hero caption explicitly says "Stock imagery, not a Buildcore build." Sample-project labels are rendered from data (invariant T3, ADR-001).

Commit: `a660635 feat(imagery): stage-2 source 10 licensed architectural photos with per-image attribution registry`

## Delivery reconciliation — candidate b7b4769

All three acceptance bullets are supported: ten locally bundled licensed photos
and per-image records in `vault/ai/docs/imagery-sources.md`; pre-sized hero,
showcase and detail assets, responsive rendered containers and below-fold lazy
loading. Source dimensions/loading are recorded in this Changes section and
`vault/ai/evidence/stage-02/README.md`; full-route visual image checks are in
`vault/ai/evidence/final-visual/final-visual-review.md`.

## Review
Reviewer: sdlc-tech-lead
Verdict: APPROVED_WITH_NOTES

Delivered feature record moved to done. Historical `status` frontmatter is
preserved because this review role cannot edit it; coordinator sets `status: done`.
Final integrated interactions passed; exact committed logs/report:
`vault/ai/evidence/final-acceptance/README.md` (candidate `b7b4769`).
Publication remains coordinator-owned/pending. No new verification or license lookup was run here.
Fix commits: none (documentation reconciliation only).
