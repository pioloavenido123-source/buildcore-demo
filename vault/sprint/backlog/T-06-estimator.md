---
id: T-06
title: Illustrative construction estimator
stage: 4
status: review
---
# T-06 — Illustrative estimator

## Acceptance
- Interactive client-side estimator on `/estimator` (inputs → illustrative ranges).
- Output visibly labeled "Illustrative only — not a quote"; disclaimer cannot be dismissed.
- Deterministic math gets targeted tests (`TDD: targeted` per project profile).
- Desktop + mobile screenshots pass.

## Implementation / verification — 2026-12-30
- Core commit: `9f1adc7`; interactive page: `6338522`.
- Independent `tests/unit/estimator.test.mjs` unchanged: 66 pass, 0 fail.
- `pnpm typecheck`, `pnpm lint`, `pnpm build`, `pnpm check:adr`: exit 0.
- Minimal authorized `allowImportingTsExtensions: true` with existing `noEmit`
  makes the required Node-compatible `.ts` coefficient import typecheck.
- Local-only form; changed inputs clear old results, errors focus area,
  reset restores defaults and clears result/errors. No storage or sends.
- Browser checks at 1440×900 and 390×844 cover default/changed calculations,
  blanks/out-of-range/nonfinite input, reset, fractional rounding, keyboard
  submit and tab sequence, empty storage, no overflow or browser errors.
- Evidence and reproducible headless verification script:
  `vault/ai/evidence/stage-04-estimator/`. Six full-page captures include
  input/result/error states. Worker inspected mobile and desktop readability.
- Full-page captures align the viewport to the header before capture:
  otherwise Chromium composites the shared offscreen fixed skip link at an
  intermediate scroll offset, creating a screenshot-only heading overlap.
- Shared development server left running. This is worker development evidence;
  coordinator owns independent visual/acceptance review and completion move.
- Graph rebuild unavailable: `ModuleNotFoundError: No module named 'graphify'`.
