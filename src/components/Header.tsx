import { Link, NavLink } from 'react-router'

/**
 * Primary navigation stays fully visible: a dedicated five-column mobile row
 * becomes an inline desktop row without hiding any destination behind a menu.
 */
const NAV_ITEMS = [
  { to: '/projects', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/estimator', label: 'Estimator' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const

const NAV_LINK = 'flex min-h-11 items-center justify-center px-1 text-xs sm:px-2 sm:text-sm'
const IDLE = `${NAV_LINK} text-concrete transition-colors duration-150 ease-out hover:text-orange`
const ACTIVE = `${NAV_LINK} text-orange`

export function Header() {
  return (
    <header className="bg-carbon">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-x-6 gap-y-2 px-4 py-3 sm:flex-row sm:items-center">
        <Link
          data-testid="nav-home"
          to="/"
          aria-label="Buildcore — home"
          className="flex min-h-11 items-center text-lg font-bold uppercase tracking-[0.2em] text-concrete"
        >
          Buildcore
        </Link>
        <nav aria-label="Primary" className="w-full sm:w-auto">
          <ul className="grid grid-cols-5 items-center sm:flex sm:gap-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  data-testid={`nav-${item.to.slice(1)}`}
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
