import type { ReactNode } from 'react'

/**
 * StatBlock — one of the home-page "By the numbers" stats. The figure is
 * rendered in the display family (Archivo Variable) so the numerals carry
 * editorial weight; the label is set in body text below. The block is
 * paired with an "Illustrative" footnote by the section shell, not here.
 *
 * `figure` accepts either a number (rendered as `text-5xl`) or a
 * free-form string for special cases like "1:1".
 */
export interface StatBlockProps {
  figure: ReactNode
  label: string
  /** Optional descriptive line under the label (e.g. "Across Texas"). */
  detail?: string
}

export function StatBlock({ figure, label, detail }: StatBlockProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-display text-5xl font-bold leading-none tracking-[-0.02em] text-carbon sm:text-6xl">
        {figure}
      </span>
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-carbon/70">{label}</span>
      {detail ? <span className="text-sm leading-relaxed text-carbon/60">{detail}</span> : null}
    </div>
  )
}
