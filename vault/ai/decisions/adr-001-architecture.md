# ADR-001: Stage-1 Architecture — Buildcore Portfolio Demo

**Status:** Accepted
**Date:** 2026-12-30

## Status

Status: Accepted

Decided at Stage 1 (foundation). This record is the stack authority cited by `AGENTS.md` Rule 6 and `SPEC.md § Stack`; it governs the client-only architecture of Stages 1–5. The bold `**Status:**` header line is the machine-checked source of truth — on any status change, update it and the plain line at the top of this section together. Decisions below change by amending this record, never by silently bypassing it.

## Context

Buildcore is a fictional premium general contractor built as a portfolio demo: it must read as a real premium contractor's site while staying transparently fictional. Stage 1 delivers a runnable foundation; home, projects, estimator, services, about and contact are built in Stages 2–5; an admin CMS and isolated, resettable lead capture are deferred to later stages (backlogged, not discarded).

Hard conditions: no backend, database, external service, email or payments in Stage 1; the result must run locally with `pnpm install && pnpm dev` and build to a static client bundle with no server-side runtime; SEO and analytics are out of scope; no deployment is authorized. Environment: Node v24.14.1, pnpm 10.28.2, dev server bound to `127.0.0.1:5190` only (5173/5174 are reserved by another project on this host). The agent fleet building later stages works with React-oriented skills and screenshot-driven verification at 1440×900 and 390×844. Library state was doc-verified (Context7) on 2026-12-30: Vite 8 with `@vitejs/plugin-react` v6, React 19, Tailwind CSS v4 via `@tailwindcss/vite`, react-router v7 declarative mode.

## Decision

**Chosen stack: candidate (a)** — a client-side single-page application with no server runtime.

| Concern | Decision |
|---------|----------|
| Build tool | Vite 8 with `@vitejs/plugin-react` — dev server (HMR) and static production build |
| UI runtime | React 19 with TypeScript in strict mode |
| Styling | Tailwind CSS v4 through `@tailwindcss/vite`; design tokens declared in `@theme` in `src/index.css`; no `tailwind.config.js` |
| Routing | react-router v7 declarative mode — single `react-router` package, `BrowserRouter` |
| Package manager | pnpm; `pnpm-lock.json` committed so a clean checkout reproduces the build |
| Output | Static bundle (HTML, JS, CSS, assets) that any static file server can serve |

Why this stack fits here: the demo is judged on interactive showcases, a live estimator and — later — an admin interface, so one component model for the whole product beats a content framework with embedded islands. react-router in declarative mode keeps routing as plain React components without a framework-style data/API layer the demo has no backend for. Tailwind v4's CSS-first configuration lets `vault/ai/docs/design-tokens.json` map directly into `@theme`, so tokens change in one stylesheet and no JavaScript config file exists to drift. React is also the idiom of the fleet's implementation and review skills, so their guidance applies without translation. A plain Vite SPA leaves the backend entirely open: the later backend ADR can choose any runtime, datastore and API style.

### Service boundaries

**None in Stage 1.** There is no API, database or external dependency; the only artifact is the static bundle. Later stages may add, each behind its own decision: an admin/lead API with an isolated, resettable datastore; owner authentication; and a static host for deployment. Email, payments and analytics stay out unless the user separately approves them.

Internal module boundaries (import directions are the contract; exact file layout is the implementing worker's call):

```
index.html → src/main.tsx → router → RootLayout = DemoDisclosure + Header + routed page + Footer
pages      → components (shared UI) · features (pure logic) · content (typed demo data)
features   → content types only — no DOM, router or component imports
content    → nothing app-internal — plain typed data modules
```

- Only the router imports pages; pages never import each other.
- Sample projects, services and estimator coefficients live in `src/content/` as typed data. This is the single seam the admin CMS stage later swaps (in-bundle data for an API) without rewriting pages. No adapter layer is built before it is needed.
- Estimator arithmetic lives in `src/features/` as pure functions, unit-testable without a DOM; Stage 4 introduces the first targeted tests per `AGENTS.md`.

### Iteration model — frontend-first with routed stubs

- Every route in the design foundation's Page Inventory exists from Stage 1: a Home shell, six placeholder pages and NotFound.
- Each stage replaces only its own stubs with real pages. Navigation never links to a route that does not exist, and a stage is not finished while its placeholder remains.
- No backend iteration occurs. The verification harness — route list plus desktop/mobile screenshots per route — is stable from Stage 1 onward.

### State management

- Local component state only (`useState` / `useReducer`): estimator inputs, menu open/closed, selected filters.
- The URL is the only shared state (`/projects/:id` selects a project). Static content and transparency flags are imports, not state.
- No global store of any kind (no Zustand, Redux, Jotai or app-wide Context store). Introducing one amends this record; server-state caching is decided by the backend ADR.

### When-backend decision rule

The backend stays absent until the first task that needs data to outlive a page reload or an owner-only surface — the admin CMS or lead-capture stage. That task does not implement: it opens a new ADR deciding the runtime, datastore, API contract, authentication and the isolated/resettable data model. Deployment needs separate infrastructure approval. Until then there is no server code, no mock server, and no browser storage (`localStorage`/`IndexedDB`) standing in for a database.

### Transparency invariants — architectural, not cosmetic

| Invariant | Where it is enforced |
|-----------|----------------------|
| Persistent Portfolio Demo disclosure | Rendered once by the root layout outside the routed page; non-dismissible; on every route including NotFound; pages cannot remove or hide it |
| Footer fictional-company notice | Root layout footer, mounted on every route |
| "Sample Project" label | Required property of the project content type; cards and detail pages render the label from data, so unlabeled content fails typecheck |
| "Illustrative" estimate | The estimator result is one component that always renders the figure and its disclaimer together; coefficients are declared illustrative in `src/content/` |
| Forms never send | Submission is acknowledged in component state only, labeled as demo behavior; nothing is stored or transmitted |

These are hard requirements of `SPEC.md`. Removing or weakening one requires a new ADR and user approval.

### Inline decisions

- **Motion:** CSS-first micro-transitions (150–250 ms, `ease-out`). A single `prefers-reduced-motion: reduce` rule in `src/index.css` disables non-essential motion site-wide. No JavaScript animation library without amending this record.
- **Fonts:** open-licence families bundled locally via `@fontsource` — no font CDN and no runtime network fonts. Stage 1 ships a system font stack; Stage 2 selects the families per `design-tokens.json`.
- **Design tokens:** `design-tokens.json` is the source of truth; `@theme` is its encoded copy and the two can drift. Token changes are made JSON first, then CSS.

## Alternatives Considered

| Candidate | Static output, no server? | Assessment | Verdict |
|----------|---------------------------|------------|---------|
| (a) Vite 8 + React 19 + TypeScript + Tailwind v4 + react-router v7 (declarative) | Yes | One component model for the whole demo; two build plugins; backend left open; matches fleet skills | **Chosen** |
| (b) Astro with React islands | Yes — `output: 'static'` is the default | Strong for indexed content pages and image handling, but SEO is out of scope here. Showcases, estimator and the later admin UI would all be islands inside `.astro` pages, giving two component models. Server features later require committing to a server adapter's runtime. | Rejected — optimizes for needs this demo does not have |
| (c) Next.js App Router | Only with `output: 'export'` | React-native for the fleet, but a static export drops exactly the server features that justify Next.js (Server Actions, request-backed Route Handlers, default image optimization, rewrites). Adopting them later forces a Node.js server and a hosting model — a backend decision `SPEC.md` defers to its own ADR. | Rejected — pre-decides the deferred backend |

Reopen trigger: if Buildcore becomes a real, publicly deployed marketing site where search indexing and image performance matter, re-evaluate Astro.

## Consequences

- Every stage stays runnable from a clean checkout with no runtime or operations cost, and is verified by the same route-and-screenshot harness.
- The `src/content/` seam lets the CMS stage change the data source without page rewrites; until then, content edits are code commits.
- The backend runtime, datastore and API style remain unconstrained until the backend ADR.

Accepted costs and the constraints they create:

- **No server-rendered HTML.** The page shell is empty until JavaScript loads, so `index.html` must set the carbon background to avoid a white flash; there is no SEO (an accepted non-goal).
- **Deep links need a fallback.** Vite's dev and preview servers serve `index.html` for unknown paths; any future static host must do the same for `/projects/:id` links.
- **Port configuration is mandatory.** Vite defaults to port 5173 — reserved on this host — and falls back to the next free port instead of failing. The dev server configuration must set `127.0.0.1`, port `5190` and `strictPort: true`.
- **No image pipeline.** Stage 2 commits pre-sized, licensed image assets with source records; nothing optimizes them at build time.
- **One bundle by default.** All pages ship together until route-level lazy loading is added — do it when initial JavaScript exceeds roughly 200 kB gzip.

Future agents must not add server code, a database, an external service or browser-storage persistence before the backend ADR; nor a global store, animation library, component kit or font CDN without an amendment; nor link navigation to a route that does not exist.

## Staged Evolution

| Stage | Adds | Architectural impact |
|------|------|----------------------|
| 1 — Foundation | Repository, docs, this record, scaffold: router, eight routes, tokens in `@theme`, transparency chrome | Establishes boundaries, invariants and the verification harness |
| 2 — Brand & Home | Hero, typography, home composition, licensed imagery with attribution registry | Font dependency and image assets; no boundary change |
| 3 — Projects | Showcase grid and sample-project detail pages | Project records in `src/content/`; sample-label invariant exercised |
| 4 — Estimator & Services | Illustrative estimator, services section | Pure estimator functions and the first targeted tests |
| 5 — Content & Polish | About and contact with non-sending forms, responsive, motion and accessibility polish | No boundary change |
| Later — Admin & leads | Admin CMS, isolated resettable lead store | **New ADR required** — backend, datastore, authentication, API contract, hosting; may add a store or data-fetching library |
| Later — Deployment | Public URL | Infrastructure approval and a hosting decision including the SPA fallback |
