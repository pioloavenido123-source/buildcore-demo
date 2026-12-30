import { PlaceholderPage } from '../components/PlaceholderPage'

/**
 * Estimator placeholder — Stage 4 adds the interactive illustrative estimator
 * (pure functions land in `src/features/`, coefficients in `src/content/`).
 * Its one hard rule is already decided: every result renders its disclaimer
 * with the figure — "Illustrative only — not a quote" (ADR-001).
 */
export function EstimatorPage() {
  return (
    <PlaceholderPage
      title="Estimator"
      stage="Stage 4"
      note="The interactive estimator will be built here — every result labeled 'Illustrative only — not a quote'."
    />
  )
}
