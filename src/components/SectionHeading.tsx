import type { ReactNode } from 'react'
import { Eyebrow } from './Eyebrow'

/**
 * SectionHeading — the standard "eyebrow + headline + intro" trio for a
 * section. The eyebrow tone is paired to the surface tone; the headline
 * color follows the surface; the intro uses `text-ink-muted` on carbon and
 * `text-carbon/70` on concrete.
 *
 * The headline is rendered as an <h2> by default; sections with their own
 * <h1> already on the page should keep the default. Subordinate sections
 * (e.g. the estimator teaser under a major heading) may opt out with
 * `headingAs="p"` if they need to step down a level.
 */
export type SectionSurface = 'carbon' | 'concrete'

export interface SectionHeadingProps {
  eyebrow: ReactNode
  heading: ReactNode
  intro?: ReactNode
  /** Surface the section sits on. Drives color tokens. Default "carbon". */
  surface?: SectionSurface
  /** Element for the headline. Default "h2". */
  headingAs?: 'h2' | 'h3' | 'p'
  className?: string
}

export function SectionHeading({
  eyebrow,
  heading,
  intro,
  surface = 'carbon',
  headingAs: Heading = 'h2',
  className = '',
}: SectionHeadingProps) {
  const headlineColor = surface === 'carbon' ? 'text-concrete' : 'text-carbon'
  const introColor = surface === 'carbon' ? 'text-ink-muted' : 'text-carbon/70'
  const eyebrowTone = surface === 'carbon' ? 'orange' : 'ink'

  return (
    <header className={`flex flex-col gap-4 ${className}`}>
      <Eyebrow tone={eyebrowTone}>{eyebrow}</Eyebrow>
      <Heading
        className={`max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.01em] sm:text-5xl lg:text-[56px] ${headlineColor}`}
      >
        {heading}
      </Heading>
      {intro ? (
        <p className={`max-w-2xl text-base leading-relaxed sm:text-lg ${introColor}`}>{intro}</p>
      ) : null}
    </header>
  )
}
