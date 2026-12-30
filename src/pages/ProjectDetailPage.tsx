import { useParams } from 'react-router'
import { PROJECTS } from '../content/projects'
import { PlaceholderPage } from '../components/PlaceholderPage'

/**
 * Sample-project detail placeholder. Stage 3 replaces this with the full
 * template; until then the record's title and required sample label render
 * FROM DATA (ADR-001 invariant — the content type makes an unlabeled project
 * fail typecheck, so the UI can never ship unlabeled showcase content).
 */
export function ProjectDetailPage() {
  const { id } = useParams()
  const project = PROJECTS.find((candidate) => candidate.id === id)

  if (!project) {
    // Unknown /projects/:id links are never published in the nav; this guard
    // keeps manual deep links honest without any invented content.
    return (
      <PlaceholderPage
        title="Project not found"
        stage="Stage 3"
        note="No sample project exists for this address — all project records are demo data."
      />
    )
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
        {project.sampleLabel}
      </p>
      <h1 className="mt-3 text-3xl font-bold text-concrete sm:text-5xl">{project.title}</h1>
      <p className="mt-4 max-w-2xl text-base text-ink-muted">{project.summary}</p>
      <p className="mt-6 text-sm text-ink-muted">
        Stage placeholder — the full project page (gallery, specs, story) is built in Stage 3.
      </p>
    </div>
  )
}
