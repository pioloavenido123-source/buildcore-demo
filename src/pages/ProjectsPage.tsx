import { useState } from 'react'
import { Button } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'
import { ProjectCard } from '../components/ProjectCard'
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '../content/projects'

export function ProjectsPage() {
  const [category, setCategory] = useState<ProjectCategory | 'All'>('All')
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const projects = PROJECTS.filter(
    (project) =>
      (category === 'All' || project.category === category) &&
      `${project.title} ${project.location} ${project.summary}`.toLowerCase().includes(query),
  )

  function resetFilters() {
    setCategory('All')
    setSearch('')
  }

  return (
    <>
      <section className="mx-auto w-full max-w-6xl px-4 pb-12 pt-14 sm:pb-16 sm:pt-24">
        <Eyebrow>Selected concepts · 01—03</Eyebrow>
        <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h1 className="font-display text-5xl font-bold leading-[1.04] sm:text-7xl lg:col-span-7 lg:text-[72px]">
            Different briefs.
            <br />
            Same discipline.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-ink-muted lg:col-span-5">
            Homes, workspaces and buildings given a second purpose. Explore three fictional project
            briefs, each shaped by a clear idea about how a space should feel and function.
          </p>
        </div>
        <p className="mt-8 max-w-3xl border-l-2 border-orange pl-4 text-sm leading-relaxed text-ink-muted">
          Every entry is a Sample Project, not completed work. Licensed photographs show architectural
          references, not buildings designed or constructed by Buildcore.
        </p>
      </section>

      <section aria-label="Sample project collection" className="mx-auto w-full max-w-6xl px-4 pb-20 sm:pb-28">
        <div className="flex flex-col gap-6 border-y border-concrete/20 py-6 lg:flex-row lg:items-end lg:justify-between">
          <fieldset>
            <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Filter by project type
            </legend>
            <div className="flex flex-wrap gap-2">
              {(['All', ...PROJECT_CATEGORIES] as const).map((option) => (
                <button
                  data-testid={`project-filter-${option.toLowerCase().replaceAll(' ', '-')}`}
                  key={option}
                  type="button"
                  aria-pressed={category === option}
                  onClick={() => setCategory(option)}
                  className={`min-h-11 border px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                    category === option
                      ? 'border-concrete bg-concrete text-carbon'
                      : 'border-concrete/25 text-concrete hover:border-orange hover:text-orange'
                  }`}
                >
                  {option === 'All' ? 'All projects' : option}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="w-full lg:max-w-64">
            <label htmlFor="project-search" className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Search sample projects
            </label>
            <input
              data-testid="project-search"
              id="project-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Name, place or detail"
              className="min-h-11 w-full border border-concrete/60 bg-carbon-soft px-3 py-2 text-base text-concrete placeholder:text-ink-muted"
            />
          </div>
        </div>
        <p role="status" className="py-6 text-sm text-ink-muted">
          {projects.length} {projects.length === 1 ? 'sample project' : 'sample projects'}
          {category !== 'All' ? ` · ${category}` : ''}
        </p>
        {projects.length ? (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.id}>
                <ProjectCard project={project} image={project.cover} />
                <p className="mt-4 border-t border-concrete/15 pt-3 text-xs uppercase tracking-[0.12em] text-ink-muted">
                  {project.category} · {project.area}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="border border-concrete/20 bg-carbon-soft px-6 py-14 text-center sm:py-20">
            <h2 className="text-3xl">No matching sample projects</h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-muted">
              Try a different name or project type, or clear your filters to see the full collection.
            </p>
            <button data-testid="project-clear-filters" type="button" onClick={resetFilters} className="mt-6 min-h-11 bg-orange px-5 py-3 text-sm font-semibold text-carbon hover:bg-concrete">
              Clear filters
            </button>
          </div>
        )}
      </section>

      <section className="bg-concrete py-16 text-carbon sm:py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow tone="ink">From a brief to a budget</Eyebrow>
            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">Explore the numbers behind an idea.</h2>
          </div>
          <div className="flex flex-col items-start gap-6 lg:pl-16">
            <p className="max-w-lg leading-relaxed text-carbon/75">
              Adjust the scope and finish level in the demo estimator. Every result is illustrative
              only — not a quote or an offer of construction services.
            </p>
            <Button to="/estimator" variant="onLight">Try the estimator</Button>
          </div>
        </div>
      </section>
    </>
  )
}
