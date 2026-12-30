import { ApproachBlock } from '../components/ApproachBlock'
import { Button } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'
import { SectionHeading } from '../components/SectionHeading'

export function AboutPage() {
  return (
    <>
      <section className="bg-carbon py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-8">
            <Eyebrow>About Buildcore · A fictional studio</Eyebrow>
            <h1 className="font-display text-5xl font-bold leading-[1.04] tracking-tight text-concrete sm:text-7xl">
              Good buildings start with good decisions.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-ink-muted">
              A considered brief. An honest conversation about materials. A detail resolved before
              it reaches the site. That is the idea behind Buildcore.
            </p>
          </div>
          <aside className="border-t border-concrete/25 pt-6 lg:col-span-4 lg:self-end">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-concrete">The story, clearly told</p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Buildcore is an invented premium Austin contractor, created by Piolo for this portfolio.
              The studio, people and working methods described here are fictional. No construction
              services are offered.
            </p>
          </aside>
        </div>
      </section>

      <section className="bg-concrete py-16 text-carbon sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2 lg:gap-20">
          <SectionHeading surface="concrete" eyebrow="Our premise" heading="Less noise. More care." />
          <div className="space-y-5 text-lg leading-relaxed text-carbon/80">
            <p>
              The fictional studio takes its cues from Austin: warm materials, generous shade and
              spaces that make room for everyday life. Its imagined focus spans custom homes,
              small commercial spaces and thoughtful reuse.
            </p>
            <p>
              Rather than a signature look imposed on every brief, the Buildcore story is about
              listening first. Keep what works. Question what does not. Give the structure, the
              setting and the people using it equal attention.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-carbon py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-2 lg:gap-20">
          <SectionHeading eyebrow="An imagined working method" heading="Clarity, from first sketch to final detail."
            intro="Three principles shape every Sample Project in this portfolio. They describe the fictional brand, not a real service commitment." />
          <div className="space-y-8">
            <ApproachBlock index="01" title="Define before designing"
              body="Write down how the space should feel and function. Make priorities visible, so each later decision has something solid to stand on." />
            <ApproachBlock index="02" title="Respect the material"
              body="Choose finishes for their texture, longevity and context. Let careful junctions and simple forms do the work of decoration." />
            <ApproachBlock index="03" title="Leave nothing vague"
              body="Resolve the small things: a threshold, a handrail, the way daylight meets a wall. A coherent whole is made of deliberate details." />
          </div>
        </div>
      </section>

      <section className="bg-concrete py-16 text-carbon sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading surface="concrete" eyebrow="Fictional team" heading="Three perspectives. One shared brief."
            intro="Invented characters, not real staff or professional credentials." />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              ['Alex Rowan', 'Studio direction', 'Keeps the big picture grounded in the brief, connecting the design intent with the way a space will be used.'],
              ['Morgan Vale', 'Project coordination', 'Brings sequence and clarity to the imagined build, joining drawings, materials and trade conversations.'],
              ['Sam Ellis', 'Detail & materials', 'Looks closely at texture, proportion and finish, making the smallest elements part of the larger story.'],
            ].map(([name, role, description]) => (
              <article key={name} className="border-t border-carbon/30 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-carbon/70">{role}</p>
                <h3 className="mt-4 text-3xl">{name}</h3>
                <p className="mt-4 leading-relaxed text-carbon/80">{description}</p>
                <p className="mt-4 text-sm text-carbon/70">Fictional team member</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-carbon py-16 sm:py-24">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4">
          <SectionHeading eyebrow="Explore the idea" heading="See the principles in practice."
            intro="Browse the Sample Projects, or try a fictional enquiry. Nothing is sent, and no reply will follow." />
          <div className="flex flex-wrap gap-4">
            <Button to="/projects">View sample projects</Button>
            <Button to="/contact" variant="ghost">Try the enquiry demo</Button>
          </div>
        </div>
      </section>
    </>
  )
}
