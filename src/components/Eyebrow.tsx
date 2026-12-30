import type { ReactNode } from 'react'

/**
 * Eyebrow — uppercase, tightly-tracked label that introduces a section,
 * component, or value. Always rendered before a heading in this site.
 *
 * Two tones:
 *   - "orange" (default on carbon) — for eyebrows that pair with a dark surface
 *   - "ink" — for eyebrows that pair with a light (concrete) surface
 *
 * The label is uppercase via CSS rather than text-transform so screen readers
 * read the actual words, not "PROJECTS" letter-by-letter.
 */
export type EyebrowTone = 'orange' | 'ink' | 'muted'

export interface EyebrowProps {
  children: ReactNode
  /** "orange" on carbon, "ink" on concrete, "muted" anywhere. Default "orange". */
  tone?: EyebrowTone
  /** Optional HTML element — defaults to <p>. Use <span> when nested inside another heading. */
  as?: 'p' | 'span' | 'div'
  className?: string
}

const TONE_CLASS: Record<EyebrowTone, string> = {
  orange: 'text-orange',
  ink: 'text-carbon',
  muted: 'text-ink-muted',
}

export function Eyebrow({ children, tone = 'orange', as: As = 'p', className = '' }: EyebrowProps) {
  return (
    <As
      className={`text-xs font-semibold uppercase tracking-[0.2em] ${TONE_CLASS[tone]} ${className}`}
    >
      {children}
    </As>
  )
}
