/**
 * Home shell stub — the real hero, showcase sections and copy are composed in
 * Stage 2. This shell only proves the route, layout chrome and tokens.
 */
export function HomePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">Portfolio demo</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight text-concrete sm:text-6xl">
        Premium general contracting, demonstrated on a fictional brand.
      </h1>
      <p className="mt-4 max-w-2xl text-base text-ink-muted">
        Stage placeholder — the home page (hero, portfolio sections, estimator teaser) is composed
        in Stage 2. Nothing on this site is a real business offering.
      </p>
    </div>
  )
}
