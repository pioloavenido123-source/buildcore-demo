import { useRef, useState, type FormEvent } from 'react'
import { Button } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'

const EMPTY = { name: '', email: '', project: '', brief: '' }
type Field = keyof typeof EMPTY
type Errors = Partial<Record<Field, string>>
const FIELD_CLASS = 'mt-2 block min-h-12 w-full border border-carbon/40 bg-white px-4 py-3 text-base text-carbon placeholder:text-carbon/55 focus-visible:outline-carbon'

export function ContactPage() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const confirmationRef = useRef<HTMLDivElement>(null)

  function reset() {
    setValues(EMPTY)
    setErrors({})
    setSubmitted(false)
    requestAnimationFrame(() => (formRef.current?.elements.namedItem('name') as HTMLInputElement)?.focus())
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    // Intentionally no action, request, storage or integration: this is a local-only demo.
    event.preventDefault()
    const next: Errors = {}
    if (!values.name.trim()) next.name = 'Enter an invented name.'
    if (!values.email.trim()) next.email = 'Enter a fictional email, such as alex@example.com.'
    else if ((event.currentTarget.elements.namedItem('email') as HTMLInputElement).validity.typeMismatch) {
      next.email = 'Use an email format such as alex@example.com.'
    }
    if (!values.project) next.project = 'Choose a sample project type.'
    if (values.brief.trim().length < 20) next.brief = 'Describe your fictional project in at least 20 characters.'
    setErrors(next)
    const first = (Object.keys(next) as Field[])[0]
    if (first) {
      (event.currentTarget.elements.namedItem(first) as HTMLElement).focus()
      return
    }
    setValues(EMPTY)
    setSubmitted(true)
    requestAnimationFrame(() => confirmationRef.current?.focus())
  }

  function update(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  return (
    <section className="bg-carbon py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-6 lg:col-span-5">
          <Eyebrow>Contact · Enquiry demo</Eyebrow>
          <h1 className="font-display text-5xl font-bold leading-[1.04] tracking-tight text-concrete sm:text-6xl">
            Every good project starts with a brief.
          </h1>
          <p className="text-lg leading-relaxed text-ink-muted">
            Try a simple first conversation with our fictional Austin studio. Imagine a home,
            a new workspace or a building ready for its next chapter.
          </p>
          <div className="border-t border-concrete/25 pt-6">
            <h2 className="text-xl text-concrete">A demonstration, not an enquiry.</h2>
            <p id="demo-warning" className="mt-3 leading-relaxed text-ink-muted">
              Use fictional information only. Do not enter real names, contact details, addresses
              or sensitive information. Nothing is sent or stored. No reply will follow.
              Buildcore is not a real business and cannot take on projects.
            </p>
          </div>
          <div className="pt-2">
            <Button to="/estimator" variant="ghost">Try an illustrative estimate</Button>
          </div>
        </div>

        <div className="min-w-0 bg-concrete p-6 text-carbon sm:p-10 lg:col-span-7">
          <div ref={confirmationRef} tabIndex={-1} hidden={!submitted} className="space-y-6 focus-visible:outline-carbon">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">Local-only acknowledgement</p>
            <h2 className="text-4xl leading-tight">Demo complete. Nothing was sent.</h2>
            <p className="leading-relaxed">
              Your fictional brief passed validation in this page only. The fields have been cleared.
              Nothing was stored, no enquiry was created, and no reply will follow.
            </p>
            <button data-testid="contact-try-again" type="button" onClick={reset} className="min-h-12 bg-carbon px-5 py-3 text-sm font-semibold text-concrete hover:bg-carbon-soft">
              Try another fictional brief
            </button>
          </div>

          <form ref={formRef} onSubmit={submit} noValidate autoComplete="off" hidden={submitted}
            aria-labelledby="form-heading" aria-describedby="demo-warning form-note">
            <h2 id="form-heading" className="text-3xl">Your fictional project</h2>
            <p id="form-note" className="mt-3 text-sm leading-relaxed text-carbon/75">
              All fields are required. This form only demonstrates validation; it never sends.
            </p>
            {Object.values(errors).some(Boolean) && (
              <p role="alert" className="mt-6 border-l-4 border-carbon pl-4 font-semibold">
                Check the marked fields. Nothing has been sent.
              </p>
            )}
            <div className="mt-8 space-y-6">
              <div>
                <label htmlFor="enquiry-name" className="font-semibold">Invented name</label>
                <input data-testid="contact-name" id="enquiry-name" name="name" required maxLength={80} value={values.name}
                  onChange={(event) => update('name', event.target.value)} placeholder="Alex Example"
                  aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={FIELD_CLASS} />
                {errors.name && <p id="name-error" className="mt-2 text-sm font-semibold">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="enquiry-email" className="font-semibold">Fictional email</label>
                <input data-testid="contact-email" id="enquiry-email" name="email" type="email" required maxLength={120} value={values.email}
                  onChange={(event) => update('email', event.target.value)} placeholder="alex@example.com"
                  aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-hint email-error' : 'email-hint'} className={FIELD_CLASS} />
                <p id="email-hint" className="mt-2 text-sm text-carbon/75">Use an example.com address. No email will be sent.</p>
                {errors.email && <p id="email-error" className="mt-2 text-sm font-semibold">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="enquiry-project" className="font-semibold">Sample project type</label>
                <select data-testid="contact-project-type" id="enquiry-project" name="project" required value={values.project}
                  onChange={(event) => update('project', event.target.value)}
                  aria-invalid={!!errors.project} aria-describedby={errors.project ? 'project-error' : undefined} className={FIELD_CLASS}>
                  <option value="">Select a project type</option>
                  <option value="home">Custom home</option>
                  <option value="commercial">Commercial space</option>
                  <option value="reuse">Renovation & adaptive reuse</option>
                </select>
                {errors.project && <p id="project-error" className="mt-2 text-sm font-semibold">{errors.project}</p>}
              </div>
              <div>
                <label htmlFor="enquiry-brief" className="font-semibold">Fictional project brief</label>
                <textarea data-testid="contact-brief" id="enquiry-brief" name="brief" required minLength={20} maxLength={1200} rows={4} value={values.brief}
                  onChange={(event) => update('brief', event.target.value)}
                  placeholder="Imagine a shaded courtyard home with warm timber finishes…"
                  aria-invalid={!!errors.brief} aria-describedby={errors.brief ? 'brief-hint brief-error' : 'brief-hint'}
                  className={`${FIELD_CLASS} resize-y`} />
                <p id="brief-hint" className="mt-2 text-sm text-carbon/75">20–1,200 characters. No real locations or personal information.</p>
                {errors.brief && <p id="brief-error" className="mt-2 text-sm font-semibold">{errors.brief}</p>}
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Button data-testid="contact-submit" type="submit" variant="onLight">Preview demo acknowledgement</Button>
                <button data-testid="contact-clear" type="button" onClick={reset} className="min-h-12 px-2 py-3 text-sm font-semibold underline underline-offset-4 focus-visible:outline-carbon">
                  Clear form
                </button>
              </div>
              <p className="text-sm leading-relaxed text-carbon/75">Local demo only · Nothing sent or stored · No reply</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
