import { Link, useParams } from 'react-router'
import { Eyebrow } from '../components/Eyebrow'
import { ProjectGallery } from '../components/ProjectGallery'
import { SectionHeading } from '../components/SectionHeading'
import { PROJECTS } from '../content/projects'
// T-04 explicitly calls for the existing 404 experience for unknown project ids.
import { NotFoundPage } from './NotFoundPage'

export function ProjectDetailPage() {
  const { id } = useParams()
  const projectIndex = PROJECTS.findIndex((candidate) => candidate.id === id)
  const project = PROJECTS[projectIndex]

  if (!project) return <NotFoundPage />

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length]

  return (
    <>
      <section className="mx-auto w-full max-w-6xl px-4 pb-12 pt-10 sm:pb-16 sm:pt-16">
        <Link to="/projects" className="inline-flex min-h-11 items-center text-sm text-ink-muted underline-offset-4 hover:text-concrete hover:underline">
          <span aria-hidden="true" className="mr-2">←</span> All sample projects
        </Link>
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <Eyebrow>{project.sampleLabel} · {project.category}</Eyebrow>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.04] sm:text-7xl lg:text-[80px]">
              {project.title}
            </h1>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-ink-muted lg:col-span-4">
            {project.summary}
          </p>
        </div>
        <figure className="mt-10 sm:mt-14">
          <img
            src={project.cover.src}
            alt={project.cover.alt}
            width={1200}
            height={900}
            fetchPriority="high"
            className="aspect-[4/3] w-full object-cover sm:aspect-[2/1]"
          />
          <figcaption className="mt-3 flex flex-col gap-1 text-xs leading-relaxed text-ink-muted sm:flex-row sm:justify-between sm:gap-6">
            <span>{project.cover.caption} · Not a Buildcore build</span>
            <span>{project.cover.credit}</span>
          </figcaption>
        </figure>
      </section>

      <section className="bg-concrete py-16 text-carbon sm:py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 lg:grid-cols-12 lg:gap-16">
          <aside aria-label="Fictional project specifications" className="lg:col-span-4">
            <Eyebrow tone="ink">The concept at a glance</Eyebrow>
            <dl className="mt-6">
              {[
                ['Type', project.category],
                ['Setting', project.location],
                ['Concept year', project.year],
                ['Illustrative area', project.area],
                ['Scope', project.scope],
              ].map(([label, value]) => (
                <div key={label} className="border-t border-carbon/20 py-4">
                  <dt className="text-xs font-medium uppercase tracking-[0.15em] text-carbon/65">{label}</dt>
                  <dd className="mt-2 text-base font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-carbon/70">
              Sample Project. All specifications and the narrative are invented for this portfolio.
              No construction or business results are claimed.
            </p>
          </aside>
          <div className="flex flex-col gap-10 lg:col-span-8">
            <div>
              <h2 className="text-3xl sm:text-4xl">The brief</h2>
              <p className="mt-5 text-lg leading-relaxed text-carbon/80">{project.brief}</p>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl">A considered approach.</h2>
              <p className="mt-5 text-base leading-relaxed text-carbon/80">{project.approach}</p>
            </div>
            <div>
              <h3 className="text-xl">Design priorities</h3>
              <ul className="mt-4 space-y-4">
                {project.details.map((detail) => (
                  <li key={detail} className="flex gap-4 text-base leading-relaxed text-carbon/80">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-carbon" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-24">
        <SectionHeading
          eyebrow={`${project.sampleLabel} · Reference gallery`}
          heading="A material point of view."
          intro="Explore the architectural references behind this fictional brief. Select an image to see its detail and photographer credit."
        />
        <div className="mt-10">
          <ProjectGallery key={project.id} images={project.gallery} title={project.title} />
        </div>
      </section>

      <nav aria-label="Project navigation" className="border-t border-concrete/20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:py-16">
          <Link to="/projects" onClick={() => window.scrollTo(0, 0)} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 hover:text-orange">
            Back to all sample projects
          </Link>
          <Link
            to={`/projects/${nextProject.id}`}
            onClick={() => window.scrollTo(0, 0)}
            className="group max-w-lg"
          >
            <Eyebrow tone="muted">Next {nextProject.sampleLabel}</Eyebrow>
            <span className="mt-3 block text-2xl font-bold transition-colors group-hover:text-orange sm:text-3xl">
              {nextProject.title} <span aria-hidden="true">↗</span>
            </span>
          </Link>
        </div>
      </nav>
    </>
  )
}
