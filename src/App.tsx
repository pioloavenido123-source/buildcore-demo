import { Route, Routes } from 'react-router'
import { RootLayout } from './layouts/RootLayout'
import { HomePage } from './pages/HomePage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ServicesPage } from './pages/ServicesPage'
import { EstimatorPage } from './pages/EstimatorPage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { NotFoundPage } from './pages/NotFoundPage'

/**
 * Route map — every route in the design foundation's Page Inventory exists from
 * Stage 1 (ADR-001): stubs now, replaced one per stage. Navigation never links to
 * a route that does not exist, and `*` keeps the full chrome on unknown paths.
 */
export function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        {/* Home shell — real hero and sections land in Stage 2. */}
        <Route index element={<HomePage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:id" element={<ProjectDetailPage />} />
        {/* Stage placeholders — each replaced by its owning stage (Stages 3–5). */}
        <Route path="services" element={<ServicesPage />} />
        <Route path="estimator" element={<EstimatorPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        {/* NotFound is functional now (design-foundation inventory, Stage 1). */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
