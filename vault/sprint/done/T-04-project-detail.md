---
id: T-04
title: Sample project detail pages
stage: 3
status: ready-for-review
review_status: approved_with_notes
---
# T-04 — Project detail pages

## Acceptance
- `/projects/:id` pages with fictional project narrative, specs, gallery.
- "Sample Project" labeling persistent on page.
- Navigation back to showcase; 404 for unknown ids uses NotFoundPage.

## Implementation — 2026-12-30
- Three complete fictional narratives with concept specifications, design priorities,
  licensed cover references, photographer credits and interactive reference galleries.
- Galleries support native keyboard buttons, selected states and announced captions;
  gallery selection resets when navigating to another sample project.
- Back-to-list and next-project navigation; unknown slugs reuse the existing NotFoundPage.
- Repeated Sample Project and independent-reference-image notices avoid implying real work.

## Technical DoD Results
- [x] `pnpm typecheck`, `pnpm lint`, `pnpm build`, `pnpm check:adr`,
  `pnpm test:smoke` — each run separately, all exit 0.
- [x] Headless Chromium at 1440×900 and 390×844: all three detail links,
  direct reloads, keyboard gallery selection, next-project reset and invalid slug recovery.
- [x] Zero console/page errors or failed requests on the final browser pass;
  all main-content images load and no horizontal overflow.
- [x] Worker screenshot inspection: titles, cover crops, narrative/specification
  layout, selected gallery state and existing 404 at both viewports.

Evidence and rerun history: `vault/ai/evidence/stage-03/verification.md`.
T-04 explicitly requires NotFoundPage reuse; importing that existing page is a
small exception to ADR-001's page-import direction rather than duplicating its
404 or expanding the shared-component scope. Flagged for coordinator review.
The earlier independent-review wait is superseded by the reconciliation below.

## Delivery reconciliation — candidate b7b4769

All three original acceptance bullets are supported:
`vault/ai/evidence/stage-03/verification.md` covers narratives/specifications,
three direct slugs, galleries/reset, sample labels, back links and invalid slug;
`vault/ai/evidence/final-visual/final-visual-review.md` covers each detail at both
required viewports. `vault/ai/evidence/final-code-review.md` records the bounded
NotFound reuse exception as advisory, not a functional blocker.

## Review
Reviewer: sdlc-tech-lead
Verdict: APPROVED_WITH_NOTES

Moved to done; coordinator sets preserved historical `status` to `done`.
Final clean-checkout interaction reruns passed:
`vault/ai/evidence/final-acceptance/README.md` (candidate `b7b4769`).
Publication remains coordinator-owned/pending.
Fix commits: none (documentation reconciliation only).
