import type { ReactNode } from 'react'

/**
 * ApproachBlock — a single numbered "How we work" item. The number is set
 * in the display family at top-left; the body sits to its right on
 * desktop and below it on mobile. Orange-on-carbon for the numeral so the
 * reader can scan the section quickly.
 */
export interface ApproachBlockProps {
  /** Step number, e.g. "01", "02", "03". */
  index: string
  title: string
  body: ReactNode
}

export function ApproachBlock({ index, title, body }: ApproachBlockProps) {
  return (
    <article className="flex flex-col gap-3 border-t border-concrete-dark/15 pt-6 sm:flex-row sm:gap-8 sm:pt-8">
      <span
        aria-hidden="true"
        className="font-display text-3xl font-bold leading-none tracking-[-0.02em] text-orange sm:text-4xl"
      >
        {index}
      </span>
      <div className="flex flex-1 flex-col gap-3">
        <h3 className="font-display text-2xl font-bold leading-tight text-concrete sm:text-3xl">
          {title}
        </h3>
        <p className="max-w-prose text-base leading-relaxed text-ink-muted">{body}</p>
      </div>
    </article>
  )
}
