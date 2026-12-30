/**
 * Typed demo data — the `src/content/` seam (ADR-001). Pages import records
 * from here and never hardcode them; the admin-CMS stage later swaps this
 * module's data source for an API without rewriting pages.
 */

/**
 * Transparency invariant (ADR-001, SPEC.md): every project is a demo record and
 * must carry the sample label. The type makes the label REQUIRED with an exact
 * literal — omitting or altering it fails typecheck, so unlabeled showcase
 * content cannot compile into the UI. Cards and detail pages render this
 * property from data; they never hardcode it.
 */
export type SampleLabel = 'Sample Project'

export interface Project {
  /** URL slug used by /projects/:id */
  id: string
  title: string
  /** Required sample label — rendered from data, never hardcoded in UI. */
  sampleLabel: SampleLabel
  /** One-line fictional description (Stage 3 replaces with full records). */
  summary: string
}

/** Stage-1 seed: exactly ONE sample record (the detail-page stub exercises it). */
export const PROJECTS: Project[] = [
  {
    id: 'cedar-ridge-residence',
    title: 'Cedar Ridge Residence',
    sampleLabel: 'Sample Project',
    summary:
      'A fictional Austin hillside custom build, kept as demo material for developing the project template. This record is sample content, not a real or offered build.',
  },
]
