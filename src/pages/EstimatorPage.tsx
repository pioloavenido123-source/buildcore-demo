import { useRef, useState } from 'react'
import { finishMultipliers, projectRates } from '../content/estimator'
import { estimateConstruction } from '../features/estimator'
import { Eyebrow } from '../components/Eyebrow'

const money = (value: number) => new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', maximumFractionDigits: 0,
}).format(value)
const label = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)
const controlClass = 'mt-3 w-full rounded-none border border-carbon/60 bg-white px-4 py-3.5 text-base text-carbon focus:border-carbon'
type Estimate = ReturnType<typeof estimateConstruction>

/** The figures and their non-dismissible disclaimer always render together. */
function EstimateResult({ result }: { result: Estimate }) {
  return (
    <div>
      <p className="text-sm font-semibold text-orange">{result.disclaimer}</p>
      <h2 className="mt-5 text-xs uppercase tracking-[0.16em] text-ink-muted">Illustrative range · USD</h2>
      <p className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
        <span className="inline-block">{money(result.low)}</span>
        <span className="mx-2 text-ink-muted">–</span>
        <span className="inline-block">{money(result.high)}</span>
      </p>
      <p className="mt-4 text-sm leading-relaxed text-ink-muted">
        Invented ±15% allowance around an illustrative base of <strong className="text-concrete">{money(result.total)}</strong>.
        Not a confidence interval or an accuracy claim.
      </p>
      <h3 className="mt-8 border-t border-white/15 pt-6 text-lg">Illustrative base breakdown</h3>
      <dl className="mt-4 space-y-4 text-sm">
        {([
          ['Materials · 50%', result.breakdown.materials],
          ['Labor · 35%', result.breakdown.labor],
          ['Site management · remainder', result.breakdown.siteManagement],
        ] as const).map(([name, amount]) => (
          <div key={name} className="flex items-baseline justify-between gap-4">
            <dt className="text-ink-muted">{name}</dt>
            <dd className="shrink-0 font-semibold tabular-nums">{money(amount)}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-4 border-t border-white/15 pt-4 font-semibold">
          <dt>Illustrative base total</dt><dd className="tabular-nums">{money(result.total)}</dd>
        </div>
      </dl>
      <h3 className="mt-8 text-lg">Not included</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted">
        {result.excludedCosts.map(cost => <li key={cost}>{cost}</li>)}
      </ul>
      <p className="mt-6 text-xs leading-relaxed text-ink-muted">
        Exclusions are unpriced. This is a fictional demonstration, not a construction budget,
        service offer, or quote.
      </p>
    </div>
  )
}

export function EstimatorPage() {
  const [projectType, setProjectType] = useState('residential')
  const [area, setArea] = useState('1200')
  const [finishTier, setFinishTier] = useState('standard')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Estimate | null>(null)
  const areaRef = useRef<HTMLInputElement>(null)

  function invalidate() {
    setResult(null)
    setError('')
  }

  function reset() {
    setProjectType('residential')
    setArea('1200')
    setFinishTier('standard')
    invalidate()
  }

  return (
    <>
      <section className="bg-carbon px-4 pb-12 pt-12 text-concrete sm:pb-16 sm:pt-16">
        <div className="mx-auto max-w-6xl">
          <Eyebrow tone="orange">The planning desk · Interactive demo</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-5xl leading-[1.05] sm:text-7xl">Explore the numbers.<br />Not a real quote.</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Change the scale, project type, and finish to explore a fictional construction
            scenario. Every figure uses invented coefficients, not market pricing.
          </p>
        </div>
      </section>

      <section aria-label="Illustrative construction estimator" className="bg-concrete px-4 py-10 text-carbon sm:py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="font-display text-sm font-bold text-carbon/50">01 /</span>
              <h2 className="text-2xl sm:text-3xl">Define your scenario</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-carbon/70">Local calculation only. Nothing is saved or sent.</p>
            <form className="mt-8 space-y-6" noValidate onSubmit={event => {
              event.preventDefault()
              setResult(null)
              const numericArea = Number(area)
              if (area.trim() === '' || !Number.isFinite(numericArea) || numericArea < 100 || numericArea > 10000) {
                setError('Enter an area from 100 to 10,000 square feet. Decimals are welcome.')
                areaRef.current?.focus()
                return
              }
              setError('')
              setResult(estimateConstruction({ projectType, areaSqFt: numericArea, finishTier }))
            }}>
              <div>
                <label htmlFor="project-type" className="text-sm font-semibold">Project type</label>
                <select data-testid="estimator-project-type" id="project-type" className={controlClass} value={projectType} onChange={event => {
                  setProjectType(event.target.value); invalidate()
                }}>
                  {Object.keys(projectRates).map(type => <option key={type} value={type}>{label(type)}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="area" className="text-sm font-semibold">Floor area <span className="font-normal text-carbon/60">(square feet)</span></label>
                <input data-testid="estimator-area" id="area" ref={areaRef} className={controlClass} type="number" inputMode="decimal"
                  min="100" max="10000" step="any" required value={area}
                  aria-invalid={!!error} aria-describedby={`area-help${error ? ' area-error' : ''}`}
                  onChange={event => { setArea(event.target.value); invalidate() }} />
                <p id="area-help" className="mt-2 text-xs leading-relaxed text-carbon/70">100–10,000 sq ft · fractional areas accepted</p>
                {error && <p id="area-error" role="alert" className="mt-3 border-l-2 border-red-700 pl-3 text-sm font-semibold text-red-800">{error}</p>}
              </div>
              <div>
                <label htmlFor="finish-tier" className="text-sm font-semibold">Finish tier</label>
                <select data-testid="estimator-finish-tier" id="finish-tier" className={controlClass} value={finishTier} onChange={event => {
                  setFinishTier(event.target.value); invalidate()
                }}>
                  {Object.entries(finishMultipliers).map(([tier, multiplier]) => (
                    <option key={tier} value={tier}>{label(tier)} · {multiplier}×</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button data-testid="estimator-calculate" type="submit" className="min-h-12 bg-orange px-6 py-3 text-sm font-bold text-carbon transition-colors hover:bg-carbon hover:text-concrete">
                  Calculate illustrative range <span aria-hidden="true" className="ml-2">↗</span>
                </button>
                <button data-testid="estimator-reset" type="button" onClick={reset} className="min-h-12 px-4 py-3 text-sm font-semibold underline underline-offset-4">Reset</button>
              </div>
              <p className="text-xs leading-relaxed text-carbon/70">Illustrative only — not a quote. No location adjustment is applied.</p>
            </form>
          </div>

          <div className="border-t-4 border-orange bg-carbon p-6 text-concrete sm:p-8" aria-live="polite" aria-atomic="true">
            {result ? <EstimateResult result={result} /> : (
              <div className="py-3">
                <p className="text-sm font-semibold text-orange">Illustrative only — not a quote</p>
                <h2 className="mt-6 text-3xl">A scenario, not a commitment.</h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  Set your inputs and calculate to see an illustrative range, a base-cost breakdown,
                  and the costs this demo leaves out.
                </p>
                <div aria-hidden="true" className="my-8 flex h-20 items-end gap-3 border-b border-white/15">
                  <div className="h-8 w-1/4 bg-white/10" /><div className="h-14 w-1/4 bg-orange/70" /><div className="h-20 w-1/4 bg-white/10" />
                </div>
                <p className="text-xs leading-relaxed text-ink-muted">No current estimate. Changing any input clears the previous result; calculate again to update it.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-concrete px-4 pb-14 text-carbon sm:pb-20">
        <div className="mx-auto max-w-6xl border-t border-carbon/20 pt-8">
          <h2 className="text-2xl">Behind the illustration</h2>
          <div className="mt-6 grid gap-8 text-sm leading-relaxed text-carbon/75 md:grid-cols-3">
            <div>
              <h3 className="mb-3 text-base text-carbon">01 · Invented USD rates</h3>
              <p>Residential $200/sq ft, commercial $250/sq ft, renovation $125/sq ft.
                These are fictional demo coefficients, not local or current market prices.</p>
            </div>
            <div>
              <h3 className="mb-3 text-base text-carbon">02 · Simple, visible math</h3>
              <p>Area × project rate × finish multiplier: standard 1×, premium 1.25×,
                signature 1.5×. The base is rounded to whole USD before the range
                and breakdown. Site management takes the rounding remainder.</p>
            </div>
            <div>
              <h3 className="mb-3 text-base text-carbon">03 · A fictional allowance</h3>
              <p>The range is ±15% of the rounded base. It is not a contingency fee,
                tax provision, or confidence interval. Real scope, specifications,
                location, and site conditions are not modeled.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
