# Imagery Sources — Buildcore Portfolio Demo

> Per-image source/attribution registry for every committed photographic asset.
> Records one row per file in `src/assets/images/`. Unsplash license terms
> (`https://unsplash.com/license`) permit free commercial and non-commercial
> use without attribution; attribution is recorded here regardless as a matter
> of professional courtesy and to support future audits.
>
> Sourced 2026-12-30. Stage 2 (T-01). Each file was downloaded directly from
> the Unsplash CDN with a server-side `?w=…&h=…&q=…&fm=jpg` resize so the
> committed bytes are sized for their use and do not require local image
> processing.

## Records

| File | Photographer (handle) | Source photo page | CDN path | License | Sizes used (px) | Downloaded |
|------|----------------------|-------------------|----------|---------|-----------------|------------|
| `src/assets/images/hero/exterior-bmw-museum.jpg` | Amir Arsalan Shamsabadi (@amirarsalan93) | https://unsplash.com/photos/a-modern-buildings-architectural-exterior-T8sbCEuq1Dg | `photo-1746393464054-e640a877abe0` | Unsplash License | 1920×1080 (q=80) | 2026-12-30 |
| `src/assets/images/showcase/exterior-geometric.jpg` | Pranav Gupta | https://unsplash.com/photos/modern-building-exterior-with-geometric-architectural-elements-0YknqPc2r7Y | `photo-1758210784345-96fc36926234` | Unsplash License | 1200×900 (q=80) | 2026-12-30 |
| `src/assets/images/showcase/exterior-concrete-house.jpg` | Pixasquare (@pixasquare) | https://unsplash.com/photos/white-concrete-house-near-green-tree-during-daytime-4ojhpgKpS68 | `photo-1523217582562-09d0def993a6` | Unsplash License | 1200×900 (q=80) | 2026-12-30 |
| `src/assets/images/showcase/facade-copenhagen.jpg` | Marco Bianchetti | https://unsplash.com/photos/modern-building-facade-against-dramatic-cloudy-sky-9Y3kjfW83H8 | `photo-1757107567516-5408c8b12fc2` | Unsplash License | 1200×900 (q=80) | 2026-12-30 |
| `src/assets/images/section/courtyard-water-feature.jpg` | I P | https://unsplash.com/photos/modern-building-exterior-with-a-tranquil-water-feature-9hj4WRa8QPc | `photo-1773338359940-800463bdb926` | Unsplash License | 1600×1067 (q=80) | 2026-12-30 |
| `src/assets/images/section/plaza-shadows.jpg` | Cai Fang | https://unsplash.com/photos/a-modern-minimalist-building-with-strong-shadows-PbPOTwPjoLc | `photo-1741447419544-f760c35742d4` | Unsplash License | 1600×1067 (q=80) | 2026-12-30 |
| `src/assets/images/detail/interior-living-room.jpg` | Aalo Lens | https://unsplash.com/photos/modern-living-room-with-sectional-sofa-and-artwork-ugIfsN9l_q4 | `photo-1758957701419-2c6e266f7988` | Unsplash License | 1200×900 (q=80) | 2026-12-30 |
| `src/assets/images/detail/interior-fireplace.jpg` | GoodLifeConstruction | https://unsplash.com/photos/modern-living-room-with-fireplace-and-large-television-dFuz_4zGDEs | `photo-1771371428960-35a50c2d4e7c` | Unsplash License | 1200×900 (q=80) | 2026-12-30 |
| `src/assets/images/detail/doors-concrete.jpg` | Amber Kipp | https://unsplash.com/photos/architectural-photography-of-concrete-house-b91669bHxHI | `photo-1521672108938-ab7a5f000d1f` | Unsplash License | 1200×900 (q=80) | 2026-12-30 |
| `src/assets/images/detail/concrete-pillars.jpg` | Justin Chrn | https://unsplash.com/photos/gray-concrete-interior-D0ONc2n8_iQ | `photo-1543175531-662d97b741b9` | Unsplash License | 1200×900 (q=80) | 2026-12-30 |

## License summary

All ten images are released under the **Unsplash License**
(https://unsplash.com/license). Permitted uses include free commercial and
non-commercial use, modification, and redistribution, with no requirement to
attribute. Attribution is recorded here anyway.

The Unsplash License is a free-stock license; it is **not** the same as
public-domain (CC0), nor is it a Creative Commons license. It explicitly
prohibits compiling Unsplash photos to replicate a similar service and
selling unmodified redistributions. Buildcore's use — illustrative section
imagery on a fictional brand demo with full attribution — is well within the
license terms.

## Sourcing approach

- **Search & curation.** Architectural photography was selected for composition
  (strong vertical/horizontal structure, restrained palette, daylight), subject
  matter (modern exteriors, calm interiors, detail shots), and emotional tone
  (confident, restrained — never saccharine or stock-photo).
- **Verification.** Each photo's photographer, license URL, source-page URL,
  published date, original dimensions and content location were verified via
  the JSON-LD `ImageObject` schema on the Unsplash photo page before download.
- **Resize.** Each file was downloaded with `?w=…&h=…&q=…&fm=jpg` parameters
  so the committed file is already sized for its intended use (hero, showcase,
  section, detail). ImageMagick is not installed on this host, so all sizing
  is server-side at fetch time. No committed image is larger than its target
  size.
- **No AI generation.** SPEC.md hard rule; honored here. All imagery is
  licensed stock photography from verified Unsplash photographers.
- **No hotlinking.** Every file is downloaded into `src/assets/images/` and
  committed. The production bundle serves the bytes itself; nothing is fetched
  from Unsplash at runtime.

## What was NOT used

Photos that surfaced during research but were excluded — for the record so a
later stage can re-evaluate without redoing the search:

- `photo-1600596542815-ffad4c1539a9` (modern facade, 2020) — too high-contrast
  for the carbon-dominant hero aesthetic.
- `photo-1559067341-04a52c7d06d2` (mortgage-themed) — wrong domain entirely.
- Interior renders flagged as 3D / AI-generated ("3D render of Neo Classic…",
  "3D architectural visualization of a double-height luxury…") — Unsplash does
  permit AI-assisted images, but Buildcore's brief is photographer-shot
  architectural photography, not CGI.

## Verification trail

All ten records above were sourced on 2026-12-30 by reading each photo's
Unsplash photo page and extracting the JSON-LD `ImageObject` schema, which
carries the photographer credit, license URL, original CDN path, and
publication date. The same day, each CDN path was fetched with the size
parameters noted above. No file in the registry is older or unverified.
