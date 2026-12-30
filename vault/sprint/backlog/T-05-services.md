---
id: T-05
title: Services page
stage: 4
status: implemented
---
# T-05 — Services page

## Acceptance
- [x] `/services` with premium-GC service offerings (fictional), composed per design foundation.
- [x] Desktop + mobile screenshots pass worker visual inspection.

## Implementation
- Replaced the stub with an editorial hero, residential/commercial/renovation scopes,
  concrete deliverables, four-step process, keyboard-operated FAQ and working project,
  estimator and local-only enquiry links.
- Typed, dependency-free data seam: `src/content/services.ts`.
- Existing licensed courtyard photo, visibly credited and not claimed as Buildcore work.
- Implementation commit: `d1e6631`; base: `6338522`.
- Evidence: `vault/ai/evidence/stage-04-services/`.
- Coordinator independent visual review and integrated verification remain pending.

## Technical DoD Results
- [x] `pnpm typecheck` — exit 0, no errors.
- [x] `pnpm lint` — exit 0, no errors.
- [x] `pnpm build` — exit 0, 55 modules transformed, built in 957ms.
- [x] `pnpm check:adr` — exit 0, `1 ADRs checked, 0 violations`.
- [x] Isolated headless desktop 1440×900 / mobile 390×844 browser path:
  all five page links, four keyboard FAQ toggles, disclosure/footer, loaded image,
  no horizontal overflow, console errors, page errors or failed requests.
- [x] Actual screenshot inspection: hero, scope rows, process, expanded FAQ and final CTAs.
- [x] Live server errors empty after exercising `/services`, `/projects`, `/estimator`, `/contact`.
