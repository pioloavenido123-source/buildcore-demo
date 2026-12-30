# Module Map — Buildcore Portfolio Demo

> **Living document.** Reflects the tree as verified after the Stage 2 wave (T-01 + T-02) on 2026-12-30. Stage 1 foundation scaffold (sprint 0) plus the T-13 verification harness are unchanged from the previous verified commit (`84f2c44`); Stage 2 added licensed imagery assets, the bundled `@fontsource-variable` font packages, six shared UI components in `src/components/`, and the real `pages/HomePage.tsx` composition. Owner: tech-lead. Authority: [ADR-001 — Stage-1 Architecture](../../decisions/adr-001-architecture.md) (status `Accepted`, 2026-12-30).
>
> If this map and ADR-001 disagree, ADR-001 wins and this map is stale: fix the map. Changing a boundary itself requires an ADR-001 amendment, never a silent bypass.

## 1. Purpose and scope

Canonical reference for the **module boundaries** of the client-only scaffold (Vite 8 · React 19 · TypeScript strict · Tailwind CSS v4 · react-router v7, declarative mode): which module lives where, in which direction imports may run, which stage owns each module, and where the transparency invariants are enforced.

- Documents **what exists in the tree today**. Later-stage additions appear in §8 as planned entries only, carrying no detail beyond what ADR-001, `SPEC.md`, the task files in `vault/sprint/` and the sprint plan ([PLAN.md](../../../sprint/PLAN.md)) already state.
- Reading order for a stage worker: §2 contract → §10 where new code goes → the module's row in §5 → §7 transparency points.
- Not covered here: requirements (`SPEC.md`); visual system and page inventory ([design-foundation.md](../design-foundation.md), [design-tokens.json](../design-tokens.json)); stack rationale and alternatives (ADR-001); task scope and wave order (`vault/sprint/`).

## 2. Import contract — ADR-001 § Internal module boundaries

Quoted from ADR-001, *Decision → Internal module boundaries* (import directions are the contract; exact file layout is the implementing worker's call):

```
index.html → src/main.tsx → router → RootLayout = DemoDisclosure + Header + routed page + Footer
pages      → components (shared UI) · features (pure logic) · content (typed demo data)
features   → content types only — no DOM, router or component imports
content    → nothing app-internal — plain typed data modules
```

> Only the router imports pages; pages never import each other.
>
> Sample projects, services and estimator coefficients live in `src/content/` as typed data. This is the single seam the admin CMS stage later swaps (in-bundle data for an API) without rewriting pages. No adapter layer is built before it is needed.
>
> Estimator arithmetic lives in `src/features/` as pure functions, unit-testable without a DOM; Stage 4 introduces the first targeted tests per `AGENTS.md`.

The contract restated as the rules this map uses (IDs are local to this document):

| ID | Rule | ADR-001 wording |
|----|------|-----------------|
| C0 | Composition chain: `index.html` loads `src/main.tsx` → the router renders `RootLayout` = DemoDisclosure + Header + routed page + Footer | line 1 of the block above |
| C1 | Only the router imports pages | "Only the router imports pages" |
| C2 | Pages never import each other | "pages never import each other" |
| C3 | Pages may import components (shared UI), features (pure logic) and content (typed demo data) | "pages → components · features · content" |
| C4 | Features import content **types** only — no DOM, no router import, no component import | "features → content types only — no DOM, router or component imports" |
| C5 | Content imports nothing app-internal — plain typed data modules | "content → nothing app-internal" |
| D1 | Sample projects, services and estimator coefficients live in `src/content/` as typed data — the single seam the CMS stage swaps; no adapter layer before it is needed | first bullet above |
| D2 | Estimator arithmetic lives in `src/features/` as pure functions, unit-testable without a DOM | second bullet above |

How the contract's terms map onto the actual tree:

| Contract term | Actual module |
|---------------|---------------|
| `index.html` | `index.html` |
| `src/main.tsx` | `src/main.tsx` — mounts `BrowserRouter`; imports neither pages nor the layout |
| router | the route map in `src/App.tsx` (`<Routes>` / `<Route>`) — the only module that imports pages |
| `RootLayout` | `src/layouts/RootLayout.tsx` |
| pages | `src/pages/*Page.tsx` (8 modules) |
| components | `src/components/*.tsx` (4 modules) |
| features | `src/features/` — empty until Stage 4 |
| content | `src/content/projects.ts` |

Scope of the contract: **app-internal imports only**. Imports from packages (`react`, `react-dom`, `react-router`, `tailwindcss`) are not restricted by ADR-001 § Internal module boundaries, with the single exception of C4 (features: no router import).

Where ADR-001 is silent — observations, not rules:

- Which app-internal modules components, layouts, the router and the entry may import, beyond C1 (only the router may import a page). Today: `RootLayout` → three chrome components; `App.tsx` → `RootLayout` + the 8 pages; `main.tsx` → `App.tsx` + `index.css`; components → nothing app-internal.
- Whether components or layouts may import `features` or `content`. Today: none does.
- Whether a page may import from `src/App.tsx` or `src/layouts/`. Today: none does.
- Whether test files may import app modules directly. Today no test imports from `src/`. The Stage 4 estimator specs (planned under `tests/unit/`, PLAN.md) must reach `src/features/` for D2 — "unit-testable without a DOM" — to hold; record how that is done in this map when Stage 4 lands.
- Path aliases: none is configured (`tsconfig.json` has no `paths`; `vite.config.ts` no `resolve.alias`); every app-internal import is relative.

Turning any of these into a rule is an ADR-001 amendment. Until then, do not read this map as permitting or forbidding it.

## 3. Import-direction diagram

Arrows point **from the importer to the imported module**.

```mermaid
flowchart TD
    index["index.html"] --> main["src/main.tsx"]
    main --> router["src/App.tsx<br/>route map, the router"]
    main --> css["src/index.css<br/>@theme + @fontsource"]

    router --> layout["src/layouts/RootLayout.tsx"]
    router --> pages["src/pages/<br/>8 page modules"]
    layout --> chrome["src/components/<br/>DemoDisclosure · Header · Footer"]
    layout == renders the routed page via Outlet and never imports it ==> pages

    pages -->|6 of 8 pages| placeholder["src/components/PlaceholderPage"]
    pages -->|HomePage only| homecomps["src/components/<br/>Eyebrow · SectionHeading<br/>Button · ProjectCard<br/>StatBlock · ApproachBlock"]
    homecomps -->|ProjectCard only| projecttype["Project type from<br/>src/content/projects.ts"]
    homecomps -->|SectionHeading only| eyebrow["src/components/Eyebrow"]
    pages -->|HomePage only| assets["src/assets/images/<br/>hero · section"]
    pages -->|ProjectDetailPage only| content["src/content/projects.ts"]
    css --> tw["tailwindcss package"]
    css --> fontsource["@fontsource-variable/{archivo,inter}"]

    pages -. planned in Stage 4 .-> features["src/features/<br/>empty in Stage 1"]
    features -. planned in Stage 4 .-> content
```

| Line style | Meaning |
|-----------|---------|
| Solid arrow `A --> B` | A imports B — exists in the tree today |
| Thick arrow | Composition without an import: the routed page is placed by react-router's `<Outlet />`, so the layout never imports a page (C1) |
| Dotted arrow | Permitted by the contract (C3, C4), planned for Stage 4 — nothing in the tree yet |

Not drawn: package imports. `main.tsx` and `App.tsx` use `react-router`; `Header` uses `Link` / `NavLink`; `ProjectDetailPage` uses `useParams`; `NotFoundPage` uses `Link`; `index.css` imports `tailwindcss` and `@fontsource-variable/*`; `Button` and `ProjectCard` use `Link` (react-router).

## 4. The tree as it exists now

```
index.html                      static shell; loads /src/main.tsx
src/
├── main.tsx                    entry: StrictMode → BrowserRouter → App; imports ./index.css
├── App.tsx                     route map (the router): 1 layout route wrapping 8 child routes
├── index.css                   single stylesheet: tailwindcss import, @fontsource-variable/archivo+inter, @theme tokens (color, --font-display, --font-sans), base, reduced motion
├── vite-env.d.ts               ambient vite/client types
├── assets/
│   └── images/                 Stage 2 licensed imagery (T-01) — pre-sized at download time, 10 files in {hero,section,showcase,detail}; see vault/ai/docs/imagery-sources.md for per-image attribution
├── layouts/
│   └── RootLayout.tsx          persistent chrome + <Outlet /> for the routed page
├── components/
│   ├── DemoDisclosure.tsx      transparency invariant T1 — no imports
│   ├── Footer.tsx              transparency invariant T2 — no imports
│   ├── Header.tsx              wordmark + nav to 5 existing routes — imports react-router only
│   ├── PlaceholderPage.tsx     shared stage stub — no imports
│   ├── Eyebrow.tsx             Stage 2 — uppercase tracking label, three tones (orange/ink/muted) — no imports
│   ├── SectionHeading.tsx      Stage 2 — eyebrow + h2 + intro with surface-driven color tokens — imports Eyebrow only
│   ├── Button.tsx              Stage 2 — primary/ghost/onLight/link variants, two render modes (Link/a/button) — imports Link (react-router)
│   ├── ProjectCard.tsx         Stage 2 — sample-project tile rendering Project from data; sample label drawn from record (invariant T3) — imports Project type, Eyebrow, Link (react-router)
│   ├── StatBlock.tsx           Stage 2 — display-family figure + uppercase label, used in "By the numbers" — no imports
│   └── ApproachBlock.tsx       Stage 2 — numbered "How we work" item with title + body — no imports
├── content/
│   └── projects.ts             SampleLabel type, Project type, PROJECTS (1 seed record) — no imports
├── features/
│   └── .gitkeep                marker only — no module until Stage 4
└── pages/                      8 modules, one per route (§6)
    ├── HomePage.tsx             Stage 2 — full hero + 6 sections composed per design-foundation § Stage-2 home-page composition; imports Link (react-router), assets/images/{hero,section}, components/{ApproachBlock,Button,Eyebrow,ProjectCard,SectionHeading,StatBlock}, content/projects
    ├── ProjectsPage.tsx         imports PlaceholderPage
    ├── ProjectDetailPage.tsx    imports useParams, PROJECTS, PlaceholderPage
    ├── ServicesPage.tsx         imports PlaceholderPage
    ├── EstimatorPage.tsx        imports PlaceholderPage
    ├── AboutPage.tsx            imports PlaceholderPage
    ├── ContactPage.tsx          imports PlaceholderPage
    └── NotFoundPage.tsx         imports Link (react-router)

tests/smoke/cold-start.spec.ts   browser smoke test (T-13) — imports only @playwright/test; outside the app bundle
```

24 source files plus `.gitkeep` under `src/`. Every page module is imported by exactly one file: `src/App.tsx`.

## 5. Module tables

Columns: path · purpose · may import · must not import · owning stage. Rule IDs refer to §2. "Observed" marks what the tree does today where ADR-001 states no rule.

### 5.1 Entry, router and layout

| Path | Purpose | May import | Must not import | Owning stage |
|------|---------|------------|-----------------|--------------|
| `index.html` | Static shell: `#root` mount and the module script tag. Inline carbon background so first paint is never white (ADR-001 Consequences: no server-rendered HTML) | `src/main.tsx` — head of chain C0 | — (ADR-001 states no rule; nothing precedes it in the chain) | 1 |
| `src/main.tsx` | Entry: `createRoot(#root).render(<StrictMode><BrowserRouter><App />)`. Side-effect import of the single stylesheet | `./App`, `./index.css`; packages `react`, `react-dom`, `react-router` | — (none stated). Observed: imports no page, layout or component | 1 |
| `src/App.tsx` | **Route map — "the router" of C0 and C1.** `<Routes>` with one layout route (`<RootLayout />`) wrapping the 8 child routes | `./layouts/RootLayout`, every `./pages/*`; package `react-router` | — (none stated). Observed: imports nothing else app-internal | 1. Routes exist from Stage 1 and stay; later stages replace page implementations, not the map |
| `src/layouts/RootLayout.tsx` | Composition point of C0: `DemoDisclosure` → `Header` → `<main><Outlet /></main>` → `Footer` | `../components/DemoDisclosure`, `Header`, `Footer`; `Outlet` from `react-router` | **Pages.** The routed page arrives through `<Outlet />`, never through an import (C1). Observed: no page import | 1. Stage 5's responsive, motion and accessibility polish changes no boundary (ADR-001, Staged Evolution) |
| `src/vite-env.d.ts` | Ambient `vite/client` type reference | nothing app-internal | — (not addressed; a type-only file) | 1 |

### 5.2 Components — `src/components/` (shared UI, imported by pages per C3)

ADR-001 states no import allowance of its own for components (§2, "silent"). Observed: none of the ten imports anything beyond the explicit allowances below.

| Path | Purpose | May import | Must not import | Owning stage |
|------|---------|------------|-----------------|--------------|
| `components/DemoDisclosure.tsx` | Persistent, non-dismissible "Portfolio Demo" banner — transparency invariant T1 (§7). `role="note"`; no dismiss control exists | Observed: nothing app-internal | Pages (C1) | 1 |
| `components/Header.tsx` | Wordmark link to `/` plus `NAV_ITEMS` (`NavLink`): Projects, Services, Estimator, About, Contact — every target is an existing route | Observed: `Link`, `NavLink` from `react-router`; nothing app-internal | Pages (C1) | 1. Mobile menu behaviour is Stage 5 polish (design foundation, Persistent Chrome) |
| `components/Footer.tsx` | Fictional-company notice, sample-project / illustrative labelling notes, fictional contact details — invariant T2 | Observed: nothing app-internal | Pages (C1) | 1 |
| `components/PlaceholderPage.tsx` | Shared stub for routed placeholders; props `title`, `stage`, `note?`; its copy names the owning stage | Observed: nothing app-internal | Pages (C1) | 1. Each owning stage removes its usages; delete the component once no placeholder remains |
| `components/Eyebrow.tsx` | Uppercase, tightly-tracked label that introduces a section, component or value. Three tones (`orange` / `ink` / `muted`) pair to the surface; rendered via `<Eyebrow tone="…">…</Eyebrow>` | Observed: nothing app-internal | Pages (C1) | 2 — T-02 |
| `components/SectionHeading.tsx` | The standard "eyebrow + headline + intro" trio for a section. Surface-driven color tokens (`carbon` / `concrete`); defaults to `<h2>` | `../components/Eyebrow`; nothing else app-internal | Pages (C1) | 2 — T-02 |
| `components/Button.tsx` | CTA component with four variants (`primary` / `ghost` / `onLight` / `link`), two sizes, and three render modes (`<Link to>` / `<a href>` / `<button>`). Picks the right tag from the props passed | `Link` from `react-router`; nothing else app-internal | Pages (C1) | 2 — T-02 |
| `components/ProjectCard.tsx` | Sample-project tile for the home "Featured work" section and the Stage-3 projects grid. Renders `sampleLabel` **from data** (invariant T3) — an unlabeled record fails `pnpm typecheck` | `Project` type from `../content/projects`; `../components/Eyebrow`; `Link` from `react-router`. Nothing else app-internal | Pages (C1) | 2 — T-02 (home). Stage 3 expands the showcase grid with the same component |
| `components/StatBlock.tsx` | One of the home-page "By the numbers" stats: display-family figure + uppercase label + optional detail line | Observed: nothing app-internal | Pages (C1) | 2 — T-02 |
| `components/ApproachBlock.tsx` | A single numbered "How we work" item: index in orange + title + body, used in the home-page Approach section | Observed: nothing app-internal | Pages (C1) | 2 — T-02 |

### 5.3 Pages — `src/pages/` (one module per route)

All eight share one row of rights: **may import** components, features and content (C3); **must not import** another page (C2). Importing `react-router` hooks and links is package use, outside the contract's scope (§2).

| Path | Purpose | Imports today | Owning stage |
|------|---------|---------------|--------------|
| `pages/HomePage.tsx` | `/` real home page — hero + 6 sections composed per `design-foundation.md` § Stage-2 home-page composition (alternating carbon/concrete surface rhythm). The single `Featured work` card is `ProjectCard` rendering the seed record from `PROJECTS` with the sample label drawn from data (invariant T3). Hero imagery is brand-voice architectural photography and is captioned as such — never presented as a Buildcore build | `Link` (react-router); three images from `../assets/images/{hero,section}/`; `../components/{ApproachBlock, Button, Eyebrow, ProjectCard, SectionHeading, StatBlock}`; `../content/projects` | 2 — T-02 |
| `pages/ProjectsPage.tsx` | `/projects` placeholder — showcase grid is Stage 3 | `../components/PlaceholderPage` | 3 — T-03 |
| `pages/ProjectDetailPage.tsx` | `/projects/:id` placeholder. Reads `:id` with `useParams`, finds the record in `PROJECTS`, renders `title`, `summary` and `sampleLabel` **from data**; an unknown id renders the shared placeholder | `useParams` (react-router), `../content/projects`, `../components/PlaceholderPage` | 3 — T-04 |
| `pages/ServicesPage.tsx` | `/services` placeholder — fictional service descriptions are Stage 4 | `../components/PlaceholderPage` | 4 — T-05 |
| `pages/EstimatorPage.tsx` | `/estimator` placeholder — the illustrative estimator is Stage 4 | `../components/PlaceholderPage` | 4 — T-06 |
| `pages/AboutPage.tsx` | `/about` placeholder — fictional team and story are Stage 5 | `../components/PlaceholderPage` | 5 — T-07 |
| `pages/ContactPage.tsx` | `/contact` placeholder — the non-sending form is Stage 5 | `../components/PlaceholderPage` | 5 — T-07 |
| `pages/NotFoundPage.tsx` | `*` — functional: 404 copy and a `Link` back to `/` | `Link` (react-router) | 1 — functional now |

Replacing a placeholder means rewriting that page module in place and removing its `PlaceholderPage` import; a stage is not finished while its placeholder remains (ADR-001, Iteration model). Stage 5's site-wide polish and content pass (T-08, T-09) may touch every page and component without changing any boundary.

### 5.4 Content, features and styles

| Path | Purpose | May import | Must not import | Owning stage |
|------|---------|------------|-----------------|--------------|
| `content/projects.ts` | Typed demo data and the transparency type (T3): `type SampleLabel = 'Sample Project'`; `interface Project { id, title, sampleLabel: SampleLabel, summary }`; `PROJECTS: Project[]` with one seed record | **Nothing app-internal** (C5) — plain typed data. Observed: zero imports of any kind | Everything app-internal (C5) | 1 — seed. Stage 3 extends the records (T-03, T-04) |
| `features/` | Pure-logic home (D2). **Empty**: `.gitkeep` only; no module exists | Content **types** only (C4) | The DOM; `react-router`; components; any other app-internal module (C4) | 4 — T-06, the estimator's pure functions |
| `index.css` | Single stylesheet, imported once by `src/main.tsx`: `@import "tailwindcss"`; `@import "@fontsource-variable/archivo"` and `@import "@fontsource-variable/inter"` (both OFL-1.1, bundled — ADR-001: no font CDN, no runtime network); `@theme` tokens (encoded copy of `design-tokens.json` — change the JSON first, then CSS), including `--font-display` (Archivo Variable) and `--font-sans` (Inter Variable); base layer (body, headings, selection, `:focus-visible`); site-wide `prefers-reduced-motion` rule | `tailwindcss` package CSS; `@fontsource-variable/*` package CSS | A font CDN or runtime network fonts; a JavaScript animation library (ADR-001, Inline decisions) | 1. Stage 2 adds both `@fontsource` imports and both font-family `--font-*` vars |

### 5.5 Verification harness — outside the app bundle

Added by T-13 (infra) after Stage 1 closed. Nothing under `src/` imports it, and it imports nothing from `src/`; it exercises the running dev server.

| Path | Purpose | May import | Must not import | Owning stage |
|------|---------|------------|-----------------|--------------|
| `tests/smoke/cold-start.spec.ts` | Cold-start browser smoke, run by `pnpm test:smoke` through `scripts/smoke.sh` and `playwright.config.ts`: loads `/`, checks the transparency chrome, clicks each of the five nav links, requires zero console and page errors | Observed: `@playwright/test` only | — (ADR-001 states no rule for tests). Observed: nothing from `src/` | Infra, T-13. `tests/unit/` is planned for Stage 4 (T-06) |

## 6. Route map — `src/App.tsx`

All eight routes are children of the one layout route, so every route — `*` included — renders inside `RootLayout`'s chrome.

| Route | Page module | State today | Built in |
|-------|-------------|-------------|----------|
| `/` (index) | `HomePage` | **real (Stage 2)** — 7-section composition per `design-foundation.md` § Stage-2 home-page composition | Stage 2 — T-02 |
| `/projects` | `ProjectsPage` | placeholder | Stage 3 |
| `/projects/:id` | `ProjectDetailPage` | placeholder; record lookup with the sample label rendered from data; unknown id renders the placeholder | Stage 3 |
| `/services` | `ServicesPage` | placeholder | Stage 4 |
| `/estimator` | `EstimatorPage` | placeholder | Stage 4 |
| `/about` | `AboutPage` | placeholder | Stage 5 |
| `/contact` | `ContactPage` | placeholder | Stage 5 |
| `*` | `NotFoundPage` | functional | Stage 1 |

- A route is registered in one place: the route map in `src/App.tsx` (C1). Navigation never links to a route that does not exist (ADR-001, Iteration model). The only navigation today is `Header` (its wordmark link to `/` and `NAV_ITEMS`) and the link in `NotFoundPage`.
- The URL is the only shared state: `/projects/:id` selects a project; pages read it with `useParams`. Static content and transparency flags are imports, not state (ADR-001, State management).
- **Stage 3 note (T-04).** The task's acceptance says a 404 for unknown ids "uses NotFoundPage". `ProjectDetailPage` cannot import `NotFoundPage` (C1, C2), and `NotFoundPage` cannot be imported by anything but the router. How Stage 3 satisfies both is that task's design call within the contract — for example, not-found UI that more than one page needs is shared UI and therefore lives in `src/components/` (C3). This map does not decide it.

## 7. Transparency-invariant enforcement points

From ADR-001, *Transparency invariants — architectural, not cosmetic*. Removing or weakening any of them requires a new ADR and user approval.

| ID | Invariant | Enforcement point | State in the tree |
|----|-----------|-------------------|-------------------|
| T1 | Persistent Portfolio Demo disclosure | `components/DemoDisclosure.tsx`, rendered by `layouts/RootLayout.tsx` **outside `<Outlet />`**, above the header — so it is on every route including `*`, and no page can remove or hide it. The component has no dismiss control | Exists. `pnpm test:smoke` asserts it on `/` (visible, no button inside) and again after each of the five nav links. Not covered by that test: `/projects/:id` and `*` |
| T2 | Footer fictional-company notice | `components/Footer.tsx`, mounted by `RootLayout` after `<main>` on every route | Exists. `pnpm test:smoke` asserts the footer's "Sample content — not a real business" line on `/` |
| T3 | "Sample Project" label | `content/projects.ts`: `sampleLabel` is a **required** property typed with the literal `SampleLabel = 'Sample Project'`, so an unlabeled record fails `pnpm typecheck`. The UI renders the property from data and never hardcodes it — today `pages/ProjectDetailPage.tsx` (`{project.sampleLabel}`) | Exists. Stage 3 cards must render it from data too |
| T4 | "Illustrative" estimate | **Planned, Stage 4.** The estimator result is one component that always renders the figure and its disclaimer together; the coefficients are declared illustrative in `src/content/` | Not in the tree. `EstimatorPage` is a placeholder whose copy already states the disclaimer |
| T5 | Forms never send | **Planned, Stage 5.** Submission is acknowledged in component state only, labelled as demo behaviour; nothing is stored or transmitted | Not in the tree. No form exists |

## 8. Planned additions — by stage

Planned entries name what a stage adds and where it touches the map. Nothing here is in the tree, and nothing here decides detail the stage has not already decided.

| Stage | Planned addition | How it touches the map | Source |
|-------|------------------|------------------------|--------|
| 2 — Brand & Home | **Done (this wave).** 10 licensed architectural photos in `src/assets/images/{hero,section,showcase,detail}/`, attribution in `vault/ai/docs/imagery-sources.md`; `@fontsource-variable/archivo` and `@fontsource-variable/inter` (OFL-1.1, bundled locally); six new shared components (`Eyebrow`, `SectionHeading`, `Button`, `ProjectCard`, `StatBlock`, `ApproachBlock`); real `pages/HomePage.tsx` (7-section composition). Hero imagery is captioned as stock photography, never as a Buildcore build | Assets and dependencies, no new app-internal page imports. Image files are pre-sized at download time (Unsplash CDN `?w=…&h=…&q=…&fm=jpg`); no build-time optimizer. Both `--font-display` and `--font-sans` set in `index.css`, JSON first. No boundary change — components import components/types/Eyebrow/Link only; HomePage imports components, content and assets | ADR-001 (Staged Evolution, Inline decisions, Consequences); T-01, T-02 |
| 3 — Projects | Extended project records in `content/projects.ts` | Content data grows behind the same type and seam; the sample-label invariant (T3) is exercised by cards and detail pages | ADR-001; T-03, T-04 |
| 3 — Projects | Extended project records in `content/projects.ts` | Content data grows behind the same type and seam; the sample-label invariant (T3) is exercised by cards and detail pages | ADR-001; T-03, T-04 |
| 4 — Estimator & Services | Estimator pure functions in `features/`; illustrative estimator coefficients and service data as typed data in `content/` (the sprint plan names `src/content/services.ts`); the first unit tests — estimator specs under `tests/unit/`, run by a planned `test:unit` script | First modules under C4. No unit-test runner is installed — `@playwright/test` serves only the browser smoke — so Stage 4 chooses one | ADR-001; T-05, T-06; PLAN.md (wave 3, TDD decisions) |
| 5 — Content & Polish | About and Contact built out (non-sending form); responsive, motion and accessibility polish; content completion | Page implementations replaced in place; the last placeholders removed. No boundary change | ADR-001; T-07, T-08, T-09 |
| Later — deferred, **new ADR required** | Admin CMS; isolated, resettable lead store | Swaps the `content/` data source from in-bundle data to an API behind the same seam, without rewriting pages; may add a store or data-fetching library | ADR-001 (When-backend decision rule, Staged Evolution); T-10, T-11 |

Until the backend ADR exists there is no server code, no mock server and no browser-storage persistence standing in for a database (ADR-001, When-backend decision rule).

## 9. How the boundaries are enforced

- **C1–C5 are a review-enforced convention.** `eslint.config.js` carries no import-restriction rule and no dependency-boundary tool is installed. Neither the pre-commit gate nor a passing `pnpm lint` proves a boundary was respected.
- **Typecheck enforces T3.** `pnpm typecheck` (`tsc --noEmit`, strict) rejects a project record without its sample label.
- **The cold-start smoke enforces parts of T1 and T2** (§7): `pnpm test:smoke`, on `/` and the five nav routes.
- **Pre-commit gate** (`lefthook.yml`, T-13): ESLint on staged JS/TS files, then `pnpm typecheck`. It is the commit-time check, not a boundary check.
- **Route-level verification**: each stage's desktop and mobile screenshots per route (`AGENTS.md`, UI Verification Policy; PLAN.md, per-task verification contract).

Smoke checks to re-verify this map against the tree, run from the repository root. Expected results are as after the Stage 2 wave (T-01 + T-02); these cover static `import` statements only.

```bash
# C1 — a page module is imported from its pages/ path only by the route map: expect 8 lines, all in src/App.tsx
grep -rnE "^import .*pages/[A-Za-z]+Page'" src tests
# C2 + C3 — every relative import inside src/pages targets components/, features/ or content/, so no page imports another page: expect no output
grep -rnE "^import .*from '\.{1,2}/" src/pages | grep -vE "components/|features/|content/"
# C5 — content imports nothing: expect no output
grep -rnE "^import" src/content
# C4 — features import content types only: expect no output
grep -rnE "^import" src/features | grep -vE "import type .*content/"
# T3 — the sample label is a required literal-typed property, rendered from data
grep -n "SampleLabel\|sampleLabel" src/content/projects.ts src/pages/ProjectDetailPage.tsx
pnpm typecheck
```

## 10. Where new code goes

| Adding a… | Goes in | Imported or registered by | Rule |
|-----------|---------|---------------------------|------|
| Route or page | `src/pages/<Name>Page.tsx` | Imported only by `src/App.tsx`; registered once in the route map | C0, C1 |
| UI used by more than one page | `src/components/` | Pages | C3 — sharing runs through components, never through another page (C2) |
| Pure logic such as estimator arithmetic | `src/features/` | Pages; it imports content types only | C4, D2 |
| Demo or sample data, estimator coefficients | `src/content/` | Pages; features (types only) | C5, D1 |
| Content every route must show | `src/components/`, mounted in `RootLayout` | `RootLayout` | C0 |
| A global store of any kind | Nowhere — not before an ADR-001 amendment | — | ADR-001, State management |

## 11. Update triggers

The agent whose work causes the change updates this map in the same commit:

- a module or directory is added, removed or renamed under `src/`
- a route is added or changed, or a page stops being a placeholder
- `src/features/` gains its first module (Stage 4) or `src/content/` gains a module
- a test directory is added (`tests/unit/` in Stage 4) or the pre-commit gate changes
- a tool starts enforcing a boundary (for example an ESLint import rule)
- ADR-001 is amended or superseded, or the backend / CMS ADR is accepted
