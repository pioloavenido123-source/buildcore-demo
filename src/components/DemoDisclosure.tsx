/**
 * Persistent, non-dismissible demo banner — a hard transparency invariant
 * (SPEC.md, ADR-001), not a cookie bar. The root layout mounts it on every route
 * including NotFound; text is exact per the design foundation.
 */
export function DemoDisclosure() {
  return (
    <div
      role="note"
      className="border-b border-orange/40 bg-carbon-soft px-4 py-1.5 text-center text-xs text-ink-muted"
    >
      <strong className="font-semibold text-orange">Portfolio Demo</strong>
      <span> — Buildcore is a fictional company created by Piolo.</span>
    </div>
  )
}
