# Buildcore — Piolo's Portfolio Demo

A fictional Austin general contractor website created by **Piolo** to showcase
visual design, responsive frontend development and browser-only interactions.
Buildcore is not a real business. Its projects, team, business figures and
construction estimates are invented, not client work or verified outcomes.

Every page carries a **Portfolio Demo** disclosure and fictional-company footer.
Projects are labeled **Sample Project**; estimates are **Illustrative only — not
a quote**. Architectural photography is reference imagery, not Buildcore's work.

## Implemented public experience

- Home: architectural hero, sample work, illustrative figures, approach and service previews.
- Projects: category filters, text search, empty-state reset, and three fictional
  project detail pages with reference galleries.
- Services: fictional service descriptions and process.
- Estimator: client-side calculation with validated floor area, project type and
  finish tier, an illustrative USD range, cost breakdown, exclusions and reset.
- About: fictional studio story and team.
- Contact: accessible field validation and a local-only acknowledgement.
- Shared navigation, keyboard skip-to-main link, responsive layouts, reduced-motion
  styling and an unknown-route page.

The source uses React, TypeScript, Vite and Tailwind CSS; dependency versions and
available commands are recorded in `package.json`.

## Run locally

Requirements from `package.json`: **Node.js 24 or newer** and **pnpm 10.28.2**.
No environment variables, credentials, database or backend service are required.

From the repository root:

```sh
pnpm install
pnpm dev
```

Open http://127.0.0.1:5190/ . Development and preview are bound to localhost
with a strict port; stop an existing instance before starting another.

For background development, use the existing helper scripts:

```sh
pnpm dev:up
pnpm dev:status
pnpm dev:logs
pnpm dev:errors
pnpm dev:down
```

These helpers use Bash and keep runtime state in ignored `.dev/`.
Dependency installation also installs the repository's commit hooks.

To build and preview locally:

```sh
pnpm build
pnpm preview
```

The build is written to `dist/`. Preview uses the same local address and port as
development, so do not run them together.

## Checks and tests

```sh
pnpm typecheck
pnpm lint
pnpm test:unit
pnpm check:adr
pnpm build
pnpm test:smoke
```

- `test:unit` runs the estimator's Node test suite in `tests/unit/`.
- `check:adr` checks architecture decision records in `vault/ai/decisions/`.
- `test:smoke` runs the existing headless Playwright smoke tests in `tests/smoke/`.
  It **stops any helper-managed dev server, starts a fresh one, and stops it
  afterward**. Coordinate this command with anyone sharing the checkout.
  A Playwright-compatible Chromium installation is required.

Committed desktop/mobile evidence is under `vault/ai/evidence/`. Browser runtime
scratch files, reports and local environment files are ignored, not publication
assets.

## Estimator limits

The estimator accepts **100–10,000 square feet**, including fractional areas.
It multiplies area by invented residential, commercial or renovation rates and
a standard, premium or signature finish multiplier. Its ±15% range is a fictional
allowance, **not a confidence interval or accuracy guarantee**.

There is no market-price feed or location adjustment. Land acquisition, design
and engineering, permits and inspections, taxes and financing, demolition and
unforeseen site conditions are excluded and unpriced. Do not use the results for
construction planning, financing, procurement or contracting.

## Contact and data safety

Use fictional information only. The contact form validates in the page, displays
a local acknowledgement and clears its fields. It sends no email or network
submission, stores no enquiry, and produces no reply. Estimator inputs and
results are likewise not saved or sent. There are no payment, analytics or
external form integrations.

Never commit real personal data, environment secrets or private keys.

## Imagery and provenance

Licensed stock photographs are bundled in `src/assets/images/`. Photographer
credits, source URLs and license records are maintained per image in
`vault/ai/docs/imagery-sources.md`. These photographs illustrate fictional
scenarios; they do not document completed Buildcore projects.

## Deferred scope

Admin/CMS tools, backend/database services, persistent lead capture, resettable
visitor workflows and deployment remain deferred. No hosted demo URL is claimed
here. Publishing the source repository is not a deployment of the website.
