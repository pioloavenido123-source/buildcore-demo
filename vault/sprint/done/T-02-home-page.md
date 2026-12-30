---
id: T-02
title: Home page — hero, brand typography, composition
stage: 2
status: backlog
review_status: approved_with_notes
---
# T-02 — Home page

## Acceptance
- Hero + sections composed per `vault/ai/docs/design-foundation.md` (carbon surfaces, orange accents, concrete sections).
- Bundled open-license fonts via @fontsource (display + body families decided here).
- Persistent chrome (DemoDisclosure, Header, Footer with fictional notice) present.
- Desktop 1440 + mobile 390 screenshots pass visual review.

---

## Changes

- `src/pages/HomePage.tsx` — full home composition: 7 sections alternating carbon / carbon / concrete / carbon / concrete / concrete / carbon. Hero with display headline + image; featured work (3 sample-project cards rendered from `PROJECTS`); numbers strip on concrete; how-we-work (3 numbered blocks on carbon); services teaser with imagery; estimator teaser on concrete with inline "illustrative only — not a quote" disclaimer; final CTA. Persistent chrome is unchanged and is mounted by `RootLayout`.
- `src/components/Eyebrow.tsx` — uppercase tracking label, three tones (orange on carbon / ink on concrete / muted anywhere). Used by every section.
- `src/components/SectionHeading.tsx` — eyebrow + h2 + intro trio with surface-driven color tokens. Defaults to `<h2>`.
- `src/components/Button.tsx` — CTA component with four variants (`primary` orange / `ghost` border / `onLight` carbon-on-concrete / `link` underline), two sizes (md/lg), and three render modes (`<Link to>` / `<a href>` / `<button>`) selected by props. Picks the right tag at render time.
- `src/components/ProjectCard.tsx` — sample-project tile. Renders `sampleLabel` from data (invariant T3). New: shows project location beside the sample label and a thoughtful no-image fallback so a card without a cover still reads as a tile (large display title inside the gradient block).
- `src/components/StatBlock.tsx` — display-family figure + uppercase label + optional detail line. Used 4× on the numbers strip.
- `src/components/ApproachBlock.tsx` — numbered "How we work" item: orange index numeral + title + body. Used 3× on the approach section.
- `src/index.css` — imports `@fontsource-variable/archivo` and `@fontsource-variable/inter` (OFL-1.1, bundled — no font CDN, no runtime network per ADR-001); adds `--font-display` (Archivo Variable) and `--font-sans` (Inter Variable) to the `@theme` block; base layer now sets body font-family, headings inherit display family, and `:focus-visible` keeps the orange ring.
- `package.json` / `pnpm-lock.yaml` — adds `@fontsource-variable/archivo@6.0.1` and `@fontsource-variable/inter@6.0.1` to dependencies. Both OFL-1.1, bundled — no runtime network fonts.
- `vault/ai/docs/design-foundation.md` — Typography section now names the chosen families (Archivo Variable · Inter Variable) with their OFL-1.1 license and `@fontsource` sourcing. New `Stage-2 home-page composition (T-02)` section enumerates the 7 sections with surface, eyebrow, headline and notes per row, plus a note that the chrome is mounted by the root layout.
- `vault/ai/docs/design-tokens.json` — font decisions recorded: display family = "Archivo Variable", body family = "Inter Variable", both with explicit `@fontsource` package pins, OFL-1.1 license, axes, weights, and use notes. Scale/fluid/tracking/leading keys added for Stage-5 polish. Imagery keys now include per-image dimensions and quality by use (hero / section / showcase / detail) plus a `lazy` note that below-the-fold images carry `loading="lazy"`.
- `vault/ai/docs/architecture/module-map.md` — updated per §11 (the agent whose work changes the tree updates the map). Stage-2 row in §8 moves from planned to existing; §4 tree listing adds the new `src/assets/images/` directory, the 6 new components, and the real HomePage imports; §5.2 adds 6 component rows; §5.3 HomePage row updated; §5.4 index.css row now mentions both `@fontsource` imports and both font-family vars; §6 route map marks `/` as "real (Stage 2)"; §3 mermaid diagram extended with the new edges; §1 header note reflects the new verification commit. Edit stays within the existing structure (no rewrite).
- `src/content/projects.ts` — extended the `Project` type with `location` and `year` (fictional demo fields), added 2 more sample records (`meridian-warehouse-loft`, `north-lamar-studio`) so the home "Featured work" section shows 3 cards. All records continue to require `sampleLabel: 'Sample Project'` (invariant T3).
- `vault/ai/evidence/stage-02/{home-desktop.png,home-mobile.png,README.md}` — desktop 1440×900 + mobile 390×844 screenshots of the finished home, plus an evidence README recording provenance (tool, browser, launch mode, contexts, lazy-load scroll trigger, console errors: none).

Imagery-labeling constraint (coordinator binding, 2026-12-30) satisfied — exact captions and alt text shipped:
- Hero caption: "Photo: Amir Arsalan Shamsabadi · Unsplash License · Stock imagery, not a Buildcore build."
- Hero alt: "Modern architectural exterior of a concrete-clad building — stock photography, not a Buildcore build."
- Services teaser caption: "Photo: I P · Unsplash License"
- Services teaser alt: "Modern building courtyard with a tranquil reflecting pool and textured wall — illustrative stock photography."
- Estimator teaser alt: "Minimalist plaza with concrete bollards casting long afternoon shadows — illustrative stock photography."
- Project card alts: each ends with "illustrative stock cover for a Sample Project record."

No caption or alt text claims any building shown was built by Buildcore. Sample-project labels are rendered from data (invariant T3). Cover images are committed stock photography credited in `imagery-sources.md`.

Verification (recorded by the Stage-2 worker):
- `pnpm typecheck` exit 0
- `pnpm lint` exit 0
- `pnpm build` exit 0 — 276.22 kB JS (gzip 86.94 kB), 30.13 kB CSS (gzip 7.13 kB), 6 JPG assets, 6 woff2 font subsets bundled
- `pnpm check:adr` exit 0 — 1 ADR checked, 0 violations
- `pnpm test:smoke` exit 0 — 1 spec passed (cold start, transparency chrome, 5 nav links, zero console errors)
- `vault/ai/evidence/stage-02/home-desktop.png` — 1,468,201 B (full-page 1440×5349, lazy-loaded by scrolling every section into view first)
- `vault/ai/evidence/stage-02/home-mobile.png` — 716,913 B (full-page 390×5349, same scroll-trigger)
- `git log --oneline -1` non-empty after commit; `git status --porcelain` clean

Commits (T-02 wave):
- (T-01 imagery was a separate commit `a660635`, see `T-01-imagery-sourcing.md`)
- (T-02 commit hashes are recorded in the Stage-2 worker's completion report)

## Delivery reconciliation — candidate b7b4769

Composition, bundled Archivo/Inter fonts and persistent fictional chrome are
supported by the Changes above and `vault/ai/evidence/stage-02/README.md`.
Homepage corrections: `7a61455`, evidence `vault/ai/evidence/stage-02/REPAIR.md`.
Desktop/mobile visual review:
`vault/ai/evidence/final-visual/final-visual-review.md` (Home section).
Navigation fix `c01ef34` and `vault/ai/evidence/navigation-repair/README.md`
cover the bottom CTA arrival/Back path; coordinator reports independent acceptance.
All four original acceptance bullets are supported.

## Review
Reviewer: sdlc-tech-lead
Verdict: APPROVED_WITH_NOTES

Moved to done; coordinator must reconcile preserved historical `status` to `done`.
Optional duplicated cover mapping remains a nonblocking note in
`vault/ai/evidence/final-code-review.md`. Final integrated interactions passed:
`vault/ai/evidence/final-acceptance/README.md` (candidate `b7b4769`).
Publication remains coordinator-owned/pending.
Fix commits: none (documentation reconciliation only).
