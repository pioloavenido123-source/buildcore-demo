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
  /** Fictional location (city, state). Demo material only. */
  location: string
  /** Fictional build year for the sample record. */
  year: string
}

/**
 * Stage-2 seed: three sample records so the home page's "Featured work"
 * section reads as a real showcase preview (Stage 3 expands the list).
 * Every record is fictional demo material — the summaries say so explicitly,
 * and the type system enforces the "Sample Project" label.
 */
export const PROJECTS: Project[] = [
  {
    id: 'cedar-ridge-residence',
    title: 'Cedar Ridge Residence',
    sampleLabel: 'Sample Project',
    location: 'Austin, TX',
    year: '2024',
    summary:
      'A fictional Austin hillside custom build, kept as sample content for developing the project template. Not a real or offered build.',
  },
  {
    id: 'meridian-warehouse-loft',
    title: 'Meridian Warehouse Loft',
    sampleLabel: 'Sample Project',
    location: 'East Austin',
    year: '2023',
    summary:
      'A fictional adaptive-reuse loft conversion. Sample content — not a real or offered build; used here to populate the showcase template.',
  },
  {
    id: 'north-lamar-studio',
    title: 'North Lamar Studio',
    sampleLabel: 'Sample Project',
    location: 'North Lamar, Austin',
    year: '2025',
    summary:
      'A fictional mixed-use live/work studio. Sample content for the showcase template; not a real or offered build, and no Buildcore project exists at this address.',
  },
]
