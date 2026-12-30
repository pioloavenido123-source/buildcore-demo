import { Link } from 'react-router'
import heroPhoto from '../assets/images/hero/exterior-bmw-museum.jpg'
import cedarPhoto from '../assets/images/showcase/exterior-concrete-house.jpg'
import meridianPhoto from '../assets/images/showcase/exterior-geometric.jpg'
import northLamarPhoto from '../assets/images/showcase/facade-copenhagen.jpg'
import courtyardPhoto from '../assets/images/section/courtyard-water-feature.jpg'
import plazaPhoto from '../assets/images/section/plaza-shadows.jpg'
import { ApproachBlock } from '../components/ApproachBlock'
import { Button } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'
import { ProjectCard } from '../components/ProjectCard'
import { SectionHeading } from '../components/SectionHeading'
import { StatBlock } from '../components/StatBlock'
import { PROJECTS, type Project } from '../content/projects'

/**
 * Home page — Stage-2 composition. Seven sections alternate surface tone
 * (carbon / carbon / concrete / carbon / concrete / concrete / carbon) so
 * each section breathes against its neighbors.
 *
 * Transparency invariants (SPEC.md, ADR-001) are NOT redrawn here — the
 * persistent chrome (DemoDisclosure / Header / Footer) is mounted by
 * `RootLayout` above and below the page.
 *
 * Imagery-labeling rule (coordinator constraint, 2026-12-30): every photo
 * shipped on this page is licensed stock photography, captioned as such.
 * No caption or alt text claims any building shown was built by Buildcore.
 * Sample-project cards render their "Sample Project" label from data
 * (invariant T3) and use stock covers as illustrative imagery.
 */

/** Map a project to a stock cover image (illustrative, captioned in alt). */
const COVERS: Record<string, { src: string; alt: string }> = {
  'cedar-ridge-residence': {
    src: cedarPhoto,
    alt: 'White concrete house with a tiled walkway under a clear sky — illustrative stock cover for a Sample Project record.',
  },
  'meridian-warehouse-loft': {
    src: meridianPhoto,
    alt: 'Modern building exterior with geometric architectural elements — illustrative stock cover for a Sample Project record.',
  },
  'north-lamar-studio': {
    src: northLamarPhoto,
    alt: 'Modern building facade against a dramatic cloudy sky — illustrative stock cover for a Sample Project record.',
  },
}

function coverFor(project: Project) {
  return COVERS[project.id]
}

export function HomePage() {
  return (
    <>
      {/* 1 — Hero ---------------------------------------------------- */}
      <section className="relative isolate overflow-hidden bg-carbon text-concrete">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-20 pt-12 sm:pb-24 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-32 lg:pt-24">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <Eyebrow tone="orange">Austin · General Contracting · Demo Brand</Eyebrow>
            <h1 className="font-display text-5xl font-bold leading-[1.04] tracking-[-0.015em] text-concrete sm:text-6xl lg:text-[88px]">
              Premium buildings, sourced and built with intent.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl">
              Buildcore is a fictional Austin studio demonstrating how a premium general contractor
              should look and read on the web — composed with restraint, written with conviction, and
              never pretending at being something it isn&apos;t.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button to="/projects" variant="primary" size="lg">
                View sample projects
              </Button>
              <Button to="/estimator" variant="ghost" size="lg">
                Try the estimator
              </Button>
            </div>
          </div>
          <figure className="relative aspect-[3/4] w-full overflow-hidden bg-carbon-soft lg:col-span-5">
            <img
              src={heroPhoto}
              alt="Modern architectural exterior of a concrete-clad building — stock photography, not a Buildcore build."
              width={1920}
              height={1080}
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <figcaption className="absolute bottom-3 left-3 right-3 bg-carbon/70 px-2 py-1 text-[11px] leading-snug text-concrete backdrop-blur-sm">
              Photo: Amir Arsalan Shamsabadi · Unsplash License · Stock imagery, not a Buildcore build.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2 — Featured work ------------------------------------------ */}
      <section className="bg-carbon py-20 sm:py-28">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4">
          <SectionHeading
            eyebrow="Featured work · Sample projects"
            heading="Sample projects, never claimed as real builds."
            intro="Every card carries the Sample Project label from its data record — the type system would not let an unlabeled project reach the UI, even by mistake. Cover images are illustrative stock photography."
          />

          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                image={coverFor(project)}
                to={`/projects/${project.id}`}
              />
            ))}
          </div>

          <div>
            <Button to="/projects" variant="ghost" size="md">
              Browse all sample projects
            </Button>
          </div>
        </div>
      </section>

      {/* 3 — Numbers (concrete surface) ------------------------------ */}
      <section className="bg-concrete py-20 text-carbon sm:py-28">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4">
          <SectionHeading
            surface="concrete"
            eyebrow="By the numbers · Illustrative"
            heading="Two decades on the tools. Twelve crafts in-house."
            intro="These figures are illustrative — they exist to give the section its editorial weight, not to claim business outcomes."
          />

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
            <StatBlock figure="22" label="Years on the tools" detail="Hypothetical studio tenure" />
            <StatBlock figure="41" label="Sample builds" detail="Across all demo projects" />
            <StatBlock figure="12" label="Crafts in-house" detail="Steel · glazing · millwork" />
            <StatBlock figure="680k" label="Sq ft delivered" detail="Hypothetical, across regions" />
          </div>
        </div>
      </section>

      {/* 4 — Approach (carbon surface) ------------------------------- */}
      <section className="bg-carbon py-20 sm:py-28">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 lg:flex-row lg:gap-16">
          <div className="lg:w-1/3">
            <SectionHeading
              eyebrow="How we work"
              heading="Design discipline, on the build site."
            />
          </div>

          <div className="flex flex-1 flex-col gap-2">
            <ApproachBlock
              index="01"
              title="Brief"
              body="Program, budget, and the story the building has to tell — written down before a single line is drawn. Every sample project starts here."
            />
            <ApproachBlock
              index="02"
              title="Trade"
              body="Steel, concrete, millwork and glazing coordinated by a single project lead. The trades aren't a phone tree — they share one schedule."
            />
            <ApproachBlock
              index="03"
              title="Hand-over"
              body="A building the client knows how to run. Maintenance logs, finish schedules, and warranty notes arrive on day one, not on day ninety."
            />
          </div>
        </div>
      </section>

      {/* 5 — Services teaser (carbon + photo) ----------------------- */}
      <section className="bg-carbon py-20 sm:py-28">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 lg:flex-row lg:gap-16">
          <div className="flex flex-col gap-6 lg:w-1/2">
            <Eyebrow tone="orange">What we do</Eyebrow>
            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.01em] text-concrete sm:text-5xl">
              From ground-break to punch-list.
            </h2>
            <p className="max-w-prose text-base leading-relaxed text-ink-muted sm:text-lg">
              Custom residential, mixed-use commercial, and adaptive reuse — coordinated under a single
              contract so the client has one accountable party. The full services page lists each
              discipline in detail.
            </p>
            <div>
              <Button to="/services" variant="ghost" size="md">
                Explore services
              </Button>
            </div>
          </div>

          <figure className="relative aspect-[3/2] w-full overflow-hidden bg-carbon-soft lg:w-1/2">
            <img
              src={courtyardPhoto}
              alt="Modern building courtyard with a tranquil reflecting pool and textured wall — illustrative stock photography."
              loading="lazy"
              decoding="async"
              width={1600}
              height={1067}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <figcaption className="absolute bottom-3 left-3 right-3 bg-carbon/70 px-2 py-1 text-[11px] leading-snug text-concrete backdrop-blur-sm">
              Photo: I P · Unsplash License
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 6 — Estimator teaser (concrete surface) -------------------- */}
      <section className="bg-concrete py-20 text-carbon sm:py-28">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-12 lg:gap-16">
          <figure className="relative aspect-[3/2] w-full overflow-hidden bg-concrete-dark lg:col-span-7">
            <img
              src={plazaPhoto}
              alt="Minimalist plaza with concrete bollards casting long afternoon shadows — illustrative stock photography."
              loading="lazy"
              decoding="async"
              width={1600}
              height={1067}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Eyebrow tone="ink">Estimator</Eyebrow>
            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.01em] text-carbon sm:text-5xl">
              An illustrative budget, in under a minute.
            </h2>
            <p className="text-base leading-relaxed text-carbon/75 sm:text-lg">
              Pick a square-footage, scope and finish level — the estimator returns a placeholder
              range. It is <strong>illustrative only — not a quote</strong>; the real estimator ships
              in Stage 4.
            </p>
            <div>
              <Button to="/estimator" variant="onLight" size="md">
                Open the estimator
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 7 — Final CTA (carbon) ------------------------------------- */}
      <section className="bg-carbon py-24 sm:py-32">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-4 text-center">
          <Eyebrow tone="orange">Get in touch</Eyebrow>
          <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.01em] text-concrete sm:text-6xl">
            Start with a brief.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Tell us the program, the site, the budget. We&apos;ll write back with the next step. (The
            contact form is wired in Stage 5 — for now, the link opens the route.)
          </p>
          <div>
            <Button to="/contact" variant="primary" size="lg">
              Reach Buildcore
            </Button>
          </div>
          <Link
            to="/about"
            className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted underline-offset-4 transition-colors duration-150 ease-out hover:text-orange hover:underline"
          >
            Meet the (fictional) team
          </Link>
        </div>
      </section>
    </>
  )
}
