import { Link } from 'react-router'
import type { Project } from '../content/projects'
import { Eyebrow } from './Eyebrow'

/**
 * ProjectCard — sample-project tile for the home "Featured work" section
 * and the Stage-3 projects grid. Renders the project record from
 * `src/content/projects.ts`. The required `Sample Project` label is drawn
 * from the record itself (ADR-001 invariant — unlabeled content fails
 * typecheck), not from a hardcoded string in this component.
 *
 * Props:
 *   - project: the canonical data record
 *   - image: optional cover photo with alt text and srcset-style descriptors
 *   - to: link target (defaults to `/projects/${project.id}`)
 */
export interface ProjectCardImage {
  src: string
  alt: string
}

export interface ProjectCardProps {
  project: Project
  image?: ProjectCardImage
  /** Default: `/projects/${project.id}`. Override for routes that render preview tiles. */
  to?: string
}

export function ProjectCard({ project, image, to }: ProjectCardProps) {
  const href = to ?? `/projects/${project.id}`
  return (
    <Link
      to={href}
      aria-label={`${project.sampleLabel}: ${project.title}`}
      className="group flex flex-col gap-4 outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-4 focus-visible:ring-offset-carbon"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-carbon-soft">
        {image ? (
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-end bg-gradient-to-br from-carbon-soft via-carbon to-carbon-soft p-4"
          >
            <span className="font-display text-2xl font-bold leading-tight text-concrete/30">
              {project.title}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-carbon/70 to-transparent opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100"
        />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <Eyebrow tone="orange">{project.sampleLabel}</Eyebrow>
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
            {project.location}
          </span>
        </div>
        <h3 className="font-display text-2xl font-bold leading-tight text-concrete transition-colors duration-150 ease-out group-hover:text-orange sm:text-3xl">
          {project.title}
        </h3>
        <p className="max-w-prose text-sm leading-relaxed text-ink-muted">{project.summary}</p>
      </div>
    </Link>
  )
}
