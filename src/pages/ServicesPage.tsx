import courtyardPhoto from '../assets/images/section/courtyard-water-feature.jpg'
import { Button } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'
import { SectionHeading } from '../components/SectionHeading'
import { SERVICES, SERVICE_FAQS, SERVICE_PROCESS } from '../content/services'

export function ServicesPage() {
  return (
    <>
      <section className="mx-auto w-full max-w-6xl px-4 pb-16 pt-14 sm:pb-24 sm:pt-24">
        <Eyebrow>Services · A fictional practice</Eyebrow>
        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <h1 className="text-[clamp(3rem,6vw,5.5rem)] leading-[1.04]">
              The whole build.
              <br />
              Every detail.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
              A clear scope. A coordinated site. A considered finish. Explore a general
              contracting approach built around the space you want to make — and what it
              takes to get there.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/estimator">Explore an illustrative budget</Button>
              <Button href="#service-scopes" variant="ghost">Find your scope ↓</Button>
            </div>
          </div>
          <p className="border-l-2 border-orange pl-5 text-sm leading-relaxed text-ink-muted lg:col-span-5 lg:mb-1">
            Residential. Commercial. Renovation.
            <br />
            Three disciplines, one joined-up approach.
            <span className="mt-3 block">
              Buildcore is a fictional portfolio brand. These service descriptions are
              demonstration content, not an offer of construction services.
            </span>
          </p>
        </div>
        <figure className="mt-12 sm:mt-16">
          <img
            src={courtyardPhoto}
            alt="Contemporary courtyard with a reflecting pool and textured concrete walls — illustrative stock photography."
            width={1600}
            height={1067}
            decoding="async"
            className="h-64 w-full object-cover sm:h-80 lg:h-96"
          />
          <figcaption className="mt-3 text-xs leading-relaxed text-ink-muted">
            Architectural reference · Photo: I P / Unsplash License · Not a Buildcore build.
          </figcaption>
        </figure>
      </section>

      <section id="service-scopes" className="scroll-mt-40 border-t border-concrete/20 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-4">
          <SectionHeading
            eyebrow="01 / Areas of focus"
            heading="Different spaces. The same care."
            intro="Each brief calls for a different kind of attention. These fictional scopes show where the work starts, what is coordinated, and what a considered handover includes."
          />
          <div className="mt-12">
            {SERVICES.map((service, index) => (
              <article key={service.id} className="grid gap-8 border-t border-concrete/20 py-10 sm:py-12 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <p className="mb-4 font-display text-sm text-ink-muted">0{index + 1} / {service.label}</p>
                  <h3 className="text-3xl leading-tight sm:text-4xl">{service.title}</h3>
                </div>
                <div className="lg:col-span-4">
                  <p className="leading-relaxed text-concrete">{service.description}</p>
                  <p className="mt-5 text-sm leading-relaxed text-ink-muted">{service.distinction}</p>
                </div>
                <div className="lg:col-span-4">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">Scope considerations</p>
                  <ul className="space-y-3">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed">
                        <span aria-hidden="true" className="text-orange">↗</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="border-t border-concrete/20 pt-8">
            <Button to="/projects" variant="ghost">Explore sample projects</Button>
          </div>
        </div>
      </section>

      <section className="bg-concrete py-16 text-carbon sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <SectionHeading surface="concrete" eyebrow="02 / The approach" heading="Clarity before construction." />
            <p className="max-w-xl text-lg leading-relaxed text-carbon/75 lg:pt-8">
              Good execution starts long before the site opens. This model process keeps
              decisions visible, responsibilities defined, and the original brief in view.
            </p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_PROCESS.map((step, index) => (
              <li key={step.title} className="border-t border-carbon/30 pt-6">
                <p className="font-display text-4xl text-carbon/60">0{index + 1}</p>
                <h3 className="mt-6 text-xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-carbon/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="03 / Before the brief" heading="A few useful distinctions." />
        </div>
        <div className="lg:col-span-7">
          {SERVICE_FAQS.map((faq) => (
            <details key={faq.question} className="group border-b border-concrete/20 first:border-t">
              <summary className="cursor-pointer py-6 pr-3 text-lg font-medium leading-relaxed">
                {faq.question}
              </summary>
              <p className="max-w-xl pb-6 leading-relaxed text-ink-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="border-t border-concrete/20 bg-carbon-soft py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Eyebrow>From possibility to a plan</Eyebrow>
            <h2 className="mt-5 text-4xl leading-tight sm:text-5xl">Start with the right questions.</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-ink-muted">
              Explore scope, size and finish in the illustrative estimator, or try the demo
              enquiry form. Nothing is sent, no reply will follow, and no real services are offered.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <Button to="/estimator">Try the estimator</Button>
            <Button to="/contact" variant="ghost">Explore the demo enquiry</Button>
            <p className="text-xs text-ink-muted">Illustrative only — not a quote.</p>
          </div>
        </div>
      </section>
    </>
  )
}
