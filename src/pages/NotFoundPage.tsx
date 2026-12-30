import { Link } from 'react-router'

/**
 * NotFound — functional from Stage 1 (design-foundation page inventory).
 * The demo disclosure, header and footer stay mounted via the root layout,
 * per the transparency invariant that covers every route including this one.
 */
export function NotFoundPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">404</p>
      <h1 className="mt-3 text-3xl font-bold text-concrete sm:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-2xl text-base text-ink-muted">
        This address doesn't match any Buildcore page. The navigation above reaches every existing
        section of the demo.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block bg-orange px-4 py-2 text-sm font-semibold text-carbon transition-colors duration-150 ease-out hover:bg-concrete"
      >
        Back to home
      </Link>
    </div>
  )
}
