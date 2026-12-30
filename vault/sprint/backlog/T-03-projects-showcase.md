---
id: T-03
title: Projects showcase grid — interactive, Sample Project labeled
stage: 3
status: ready-for-review
---
# T-03 — Projects showcase

## Acceptance
- Interactive showcase grid (filtering/hover states) on `/projects`.
- Every card carries a visible "Sample Project" label.
- Desktop + mobile screenshots pass; keyboard operable.

## Implementation — 2026-12-30
- Finished three fictional briefs in `src/content/projects.ts`, retaining existing slugs.
- Category buttons, text search, live result count and a recoverable empty state.
- Reused the shared `ProjectCard`, brand typography and local licensed imagery.
- Visible reference-imagery disclosure; every card renders its required Sample Project label.

## Technical DoD Results
- [x] `pnpm typecheck` — exit 0, no errors.
- [x] `pnpm lint` — exit 0, no errors.
- [x] `pnpm build` — exit 0.
- [x] `pnpm check:adr` — exit 0; 1 ADR checked, 0 violations.
- [x] `pnpm test:smoke` — exit 0; 1 passed.
- [x] Headless Chromium at 1440×900 and 390×844: all category buttons, search,
  no-results reset, links, labels, image loading, keyboard selection and overflow verified.
- [x] Worker visual inspection of listing, collection, filtered and empty states.

Evidence and exact commands: `vault/ai/evidence/stage-03/verification.md`.
Independent final visual/architecture acceptance remains coordinator-owned;
keep this record in backlog until that acceptance is complete.
