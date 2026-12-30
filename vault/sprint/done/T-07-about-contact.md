---
id: T-07
title: About + Contact (non-sending form)
stage: 5
status: review
review_status: approved_with_notes
---
# T-07 — About + Contact

## Acceptance
- `/about` fictional team/story; `/contact` form that visibly never sends (local-only acknowledgement, clearly labeled demo behavior).
- No email integration anywhere; no real personal data collected.

## Implementation
- Finished fictional Austin studio story, values, working method and explicitly invented team.
- Accessible four-field enquiry demo: required and email-format validation, associated inline
  errors, first-error focus, keyboard submission, focused local acknowledgement, clear/retry.
- Local component state only; successful validation clears input values. No requests, storage,
  email links, real contact details, service commitments or dependencies added.

## Technical DoD Results
- [x] `pnpm typecheck` — exit 0, no errors.
- [x] `pnpm lint` — exit 0, no errors.
- [x] `pnpm build` — exit 0, Vite production bundle built.
- [x] `pnpm check:adr` — exit 0, `1 ADRs checked, 0 violations`.
- [x] Real headless Chromium: fresh contexts at 1440×900 and 390×844, direct `/about`
  and `/contact` loads; empty, required errors, invalid email, valid fictional submission,
  acknowledgement, retry and clear pass. Keyboard first-error/success/reset focus verified.
- [x] No overflow, browser errors or failed requests; zero requests during form interaction;
  cookies/localStorage/IndexedDB/sessionStorage unchanged. No backend exists.
- [x] `pnpm dev:errors` — exit 0, no error lines; shared server left running.
- [x] Screenshots saved and visually inspected under `vault/ai/evidence/stage-05-content/`.
  Exact-size viewport evidence avoids Chromium full-page offscreen-fixed-element artifacts;
  the unfocused shared skip link is asserted above the actual viewport at every capture.

## Evidence / handoff
- Reproducible check: `env -u DISPLAY -u WAYLAND_DISPLAY
  PLAYWRIGHT_BROWSERS_PATH=/home/cmark/.cache/ms-playwright
  node vault/ai/evidence/stage-05-content/verify-contact.cjs`.
- Installed Playwright Chromium with explicit `headless: true`, fresh browser context per
  viewport, no owner profile or desktop attachment. Development feedback, not frozen-release evidence.
- Initial script run had an ambiguous focus locator (fixed); next run was interrupted by the
  shared server stopping. Final complete runs pass both viewports. Not represented as clean first-run evidence.
- Independent visual review / final frozen-candidate verification belongs to the coordinator.
- Graph refresh command was attempted but unavailable: `ModuleNotFoundError: No module named 'graphify'`.

## Delivery reconciliation — candidate b7b4769

Both original acceptance bullets are supported by
`vault/ai/evidence/stage-05-content/verification.md` (fictional content, actual
validation/acknowledgement/focus path, zero interaction requests and unchanged
storage). `vault/ai/evidence/final-code-review.md` independently confirms no
delivery/persistence integration; `vault/ai/evidence/final-visual/final-visual-review.md`
covers About and Contact states at both required viewports. Field boundaries
were repaired in `b7b4769`; evidence
`vault/ai/evidence/contrast-repair/README.md`, with coordinator-reported independent
visual delta acceptance. No real personal-data collection is introduced.

## Review
Reviewer: sdlc-tech-lead
Verdict: APPROVED_WITH_NOTES

Moved to done; coordinator sets preserved historical `status` to `done`.
Older pending-review worker language above is historical. Final clean-checkout
interaction reruns passed: `vault/ai/evidence/final-acceptance/README.md`
(candidate `b7b4769`), including zero Contact requests/storage changes.
Publication remains coordinator-owned/pending.
Fix commits: none (documentation reconciliation only).
