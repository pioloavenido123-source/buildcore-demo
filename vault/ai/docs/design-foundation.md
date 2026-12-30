# Design Foundation — Buildcore Portfolio Demo

> Approved visual direction recorded at Stage 1. Live document — refine per stage, do not freeze.
> Machine-readable tokens: `vault/ai/docs/design-tokens.json` (single source of truth for values).

## Visual Direction

Premium general-contractor brand: **architectural, confident, restrained.** Dark carbon surfaces dominate; warm concrete sections provide air; orange is a scarce signal color (CTAs, key numbers, active states) — never large background fills. Strong typography carries the design before imagery does. Motion is micro and purposeful; nothing moves unless it responds to the user.

## Palette (roles)

| Token | Hex | Role |
|-------|-----|------|
| carbon | `#171717` | primary dark surface + primary ink on light |
| carbon-soft | `#232323` | raised surface on carbon (cards, header) |
| orange | `#F56322` | accent only: CTAs, key figures, active/selected |
| concrete | `#F5F4F0` | light surface (sections, estimator panel) |
| concrete-dark | `#E8E6E0` | hairlines/dividers on concrete |
| ink-muted | `#9A9A94` | secondary text on carbon |

Contrast floor: body text = carbon-on-concrete or concrete-on-carbon (both ≥ 12:1). Orange is not used for body text — large text/graphics only.

## Typography

- Direction: tall architectural grotesque. Display headings bold with tight leading; eyebrow/label text uppercase with generous letter-spacing; numerals on stat blocks set in display family for editorial weight.
- Families (Stage-2 decision, open-license, bundled via `@fontsource` so the demo runs offline — ADR-001: no font CDN, no runtime network): display — **Archivo Variable** (`@fontsource-variable/archivo@6.0.1`, OFL-1.1); body — **Inter Variable** (`@fontsource-variable/inter@6.0.1`, OFL-1.1). Both variable fonts — `wght` axis is sufficient for the demo's needs (no `wdth` axis is called for yet; tracked in tokens for future stages).
- Scale: 12 / 14 / 16 / 18 / 24 / 32 / 48 / 64 / 96 px; fluid `clamp()` sizing lands with Stage-5 polish.

## Motion

- Micro-transitions only: 150–250 ms, `ease-out`, on hover/focus/state change and small reveals.
- `prefers-reduced-motion: reduce` disables all non-essential motion — required, not optional.
- Forbidden: parallax, scroll-jacking, autoplaying video, entry animations > 400 ms.

## Page Inventory (Stage-1 routes — stubs now, built per stage)

| Route | Page | Stage built |
|-------|------|-------------|
| `/` | Home (hero → sections) | 2 |
| `/projects` | Projects showcase grid | 3 |
| `/projects/:id` | Sample project detail | 3 |
| `/services` | Services | 4 |
| `/estimator` | Illustrative estimator | 4 |
| `/about` | About (fictional team) | 5 |
| `/contact` | Contact (non-sending form) | 5 |
| `*` | NotFound | 1 (functional now) |

## Persistent Chrome (every page — Stage 1 establishes the pattern)

1. **DemoDisclosure** — slim persistent banner, visible on every route without dismissal: "Portfolio Demo — Buildcore is a fictional company created by Piolo." This is a hard transparency invariant, not a dismissible cookie bar.
2. **Header** — wordmark "BUILDCORE", nav (Projects, Services, Estimator, About, Contact), mobile menu (Stage 5 polish).
3. **Footer** — fictional-company notice, fictional contact details, "Sample content — not a real business", sample-project/illustrative-pricing notes.

## Component Inventory (Stage-1 baseline)

- `DemoDisclosure` (banner) · `Header` · `Footer` — transparency chrome
- `HomePage` (placeholder shell) · `PlaceholderPage` (routed stubs) · `NotFoundPage`
- Stage 2+ adds: hero, section shells, showcase card, estimator controls, form shells — designed against these tokens, recorded here when added.

## Stage-2 home-page composition (T-02)

The home page composes seven sections in alternating surface rhythm
(carbon / carbon / concrete / carbon / concrete / concrete / carbon). No
two adjacent sections share a surface; concrete sections let carbon
sections breathe.

| # | Section | Surface | Eyebrow | Headline | Notes |
|---|---------|---------|---------|----------|-------|
| 1 | Hero | carbon + full-bleed photo | "Austin · general contracting · demo brand" | "Premium buildings, sourced and built with intent." | Image: `hero/exterior-bmw-museum.jpg`. Two CTAs — primary orange "View projects", secondary ghost "Try the estimator". |
| 2 | Featured work | carbon | "Featured work · sample projects" | "Sample projects, never claimed as real builds." | Three sample-project cards (Stage 3 expands to the full grid). Each card renders `Sample Project` from data. |
| 3 | Numbers | concrete | "By the numbers · illustrative" | "Two decades on the tools. Twelve crafts in-house." | Four stat blocks. Every figure is illustrative; the section eyebrow says so. |
| 4 | Approach | carbon | "How we work" | "Design discipline, on the build site." | Three numbered items (Brief / Trade / Hand-over). |
| 5 | Services teaser | carbon + photo | "What we do" | "From ground-break to punch-list." | Imagery-led two-column. Link to `/services`. |
| 6 | Estimator teaser | concrete + photo | "Estimator" | "An illustrative budget, in under a minute." | "Illustrative only — not a quote" rendered next to the headline (estimator transparency rule, ADR-001). |
| 7 | Final CTA | carbon | "Get in touch" | "Start with a brief." | Single primary CTA → `/contact`. |

Persistent chrome (`DemoDisclosure` · `Header` · `Footer`) is mounted by
the root layout and renders above and below the home composition; it is not
redrawn by the home page.

## Accessibility Floor

- Semantic landmarks (header/nav/main/footer), one `h1` per page, visible focus states, keyboard-operable nav/menu, `prefers-reduced-motion` honored, alt text required once imagery lands (Stage 2, with source records in `vault/ai/docs/imagery-sources.md`).

## Verification Viewports

- Desktop `1440×900`, mobile `390×844` — every visually-done claim requires screenshots at both, per `AGENTS.md` UI verification policy.
