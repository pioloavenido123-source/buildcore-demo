import { Outlet } from 'react-router'
import { DemoDisclosure } from '../components/DemoDisclosure'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'

/**
 * Persistent chrome — ADR-001 transparency invariants rendered here, OUTSIDE the
 * routed page: the demo disclosure, footer notice and header survive on every
 * route (including NotFound), and no page can remove or hide them.
 */
export function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <DemoDisclosure />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
