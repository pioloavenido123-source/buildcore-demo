import { Link, NavLink } from 'react-router'

/**
 * Primary navigation — links ONLY to routes that exist from Stage 1 (ADR-001):
 * no Home item here, so the inactive `*`-route styling never pretends at a link.
 * Mobile menu behavior is Stage 5 polish; this row simply wraps on small screens.
 */
const NAV_ITEMS = [
  { to: '/projects', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/estimator', label: 'Estimator' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const

const IDLE = 'px-2 py-1 text-sm text-concrete transition-colors duration-150 ease-out hover:text-orange'
const ACTIVE = 'px-2 py-1 text-sm text-orange'

export function Header() {
  return (
    <header className="bg-carbon">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4">
        <Link
          to="/"
          aria-label="Buildcore — home"
          className="text-lg font-bold uppercase tracking-[0.2em] text-concrete"
        >
          Buildcore
        </Link>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap items-center gap-1 sm:gap-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => (isActive ? ACTIVE : IDLE)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
