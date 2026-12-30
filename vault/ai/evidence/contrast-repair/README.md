# Three field-boundary contrast repairs

Base: `72ac7c4` (includes released test-identifier fixes at `5915d89`).
No product writes occurred during the serialization hold. No shared server restart.

## Exact product changes

- Estimator `controlClass`: `border-carbon/25` → `border-carbon/60`.
- Contact `FIELD_CLASS`: `border-carbon/40` → `border-carbon/60`.
- Projects search only: `border-concrete/25` → `border-concrete/60`.

No labels, sizing, typography, handlers, test identifiers or other classes changed.
Contact's `data-testid="contact-submit"` remains intact.

## Rendered measurements

Raster samples from actual Chromium screenshots, device scale factor 1.
All eight affected inputs/selects/textarea were measured at desktop 1440×900
and mobile 390×844, default and keyboard focus-visible: 32 states.

The script samples the rendered top border midpoint, white/dark interior four
pixels below, and exterior six pixels above (beyond the focus outline). It
accounts for fractional CSS coordinates when mapping to screenshot pixels.
Raw RGB samples, computed styles and unrounded WCAG sRGB luminance ratios
are in `measurements.json`. This measures actual alpha composition rather
than asserting the palette token itself has sufficient contrast.

| Control / state | Rendered border | Inside | Outside | Border / inside | Border / outside |
|---|---|---|---|---:|---:|
| Estimator default | #747474 | #ffffff | #f5f4f0 | 4.6740:1 | 4.2469:1 |
| Estimator focus | #171717 | #ffffff | #f5f4f0 | 17.9278:1 | 16.2896:1 |
| Contact default / focus | #747474 | #ffffff | #f5f4f0 | 4.6740:1 | 4.2469:1 |
| Search default / focus | #a1a09e | #232323 | #171717 | 6.0154:1 | 6.8616:1 |

The 60% carbon border composites over the white field background; the 60%
concrete border composites over carbon-soft. Ratios are identical at both
viewports. Existing focus borders/outlines remain: solid carbon estimator
border; carbon contact outline; orange estimator/search outlines.
All focused fields satisfy `:focus-visible` and retain 2px outlines.

## Commands

All separately executed, exit 0; complete output retained:

- `pnpm typecheck` → no errors (`typecheck.log`).
- `pnpm lint` → no errors (`lint.log`).
- `pnpm test:unit` → 66 passed, 0 failed (`unit.log`).
- `pnpm dev:errors` → no error lines.

Browser invocation:

```sh
env -u DISPLAY -u WAYLAND_DISPLAY \
  PLAYWRIGHT_BROWSERS_PATH=/home/cmark/.cache/ms-playwright \
  node vault/ai/evidence/contrast-repair/verify.cjs
```

Explicit `chromium.launch({ headless: true })`; new test-owned context per
viewport; no personal profile/CDP/desktop use. Shared localhost server only.
Final output, exit 0:

```text
PASS: 32 raster-sampled field states; all inside/outside border contrasts >=3:1; focus-visible and test identifiers preserved
```

Earlier script calibration runs caught a one-pixel sampling offset for
fractional layout positions; the final coordinate mapping samples the actual
border consistently. No further product changes or weakened ratio thresholds
were used. Twelve field-region screenshots (three representative fields ×
two viewports × two states) were read and visually inspected.

This is bounded repair evidence. Independent coordinator/vision recheck and
the final cold-start/publication gate remain outside this worker's scope.
