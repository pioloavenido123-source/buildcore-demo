import { Outlet } from 'react-router'
import { DemoDisclosure } from '../components/DemoDisclosure'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { RouteTransition } from '../components/RouteTransition'

/**
 * Persistent chrome — ADR-001 transparency invariants rendered here, OUTSIDE the
 * routed page: the demo disclosure, footer notice and header survive on every
 * route (including NotFound), and no page can remove or hide them.
 */
export function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <RouteTransition />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <DemoDisclosure />
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
