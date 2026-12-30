/**
 * Footer — fictional-company notice + sample/illustrative labeling notes.
 * Transparency invariant: mounted by the root layout, so it appears on every
 * route (SPEC.md hard requirement; ADR-001 invariant table). Contact details are
 * invented demo material.
 */
export function Footer() {
  return (
    <footer className="border-t border-carbon-soft bg-carbon-soft">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-ink-muted">
        <p className="text-concrete">
          Buildcore is a fictional company created by Piolo. Sample content — not a real
          business.
        </p>
        <p className="mt-2 max-w-2xl">
          Every showcased build is labeled <span className="text-concrete">Sample Project</span>,
          and every figure is <span className="text-concrete">Illustrative only — not a quote</span>.
          Fictional contact: 1234 Demo Lane, Austin, TX · hello@buildcore.example
        </p>
        <p className="mt-3 text-xs">Portfolio demo · © 2026 Piolo · no real services are offered</p>
      </div>
    </footer>
  )
}
