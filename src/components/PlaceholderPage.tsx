/**
 * Shared stage-placeholder stub (design-foundation component inventory:
 * `PlaceholderPage`). Copy is honest — it names the owning stage and never
 * poses with lorem-ipsum-style filler as if the page were finished (task
 * constraint / SPEC.md transparency requirements).
 */
export interface PlaceholderPageProps {
  /** Page title, as it will appear when the stage build replaces this stub. */
  title: string
  /** Owning stage, e.g. "Stage 3" — shown in the eyebrow and the explanation. */
  stage: string
  /** Optional extra note about what the finished page will do. */
  note?: string
}

export function PlaceholderPage({ title, stage, note }: PlaceholderPageProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">{stage}</p>
      <h1 className="mt-3 text-3xl font-bold text-concrete sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-base text-ink-muted">
        This route is a stage placeholder — the finished page lands in {stage}.
      </p>
      {note ? <p className="mt-2 max-w-2xl text-sm text-ink-muted">{note}</p> : null}
    </div>
  )
}
