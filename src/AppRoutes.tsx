import { Route, Routes } from 'react-router'
import { Layout } from './layout/Layout.tsx'
import { Home } from './pages/Home.tsx'
import { NotFound } from './pages/NotFound.tsx'
import { PlaceholderPage } from './pages/PlaceholderPage.tsx'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<PlaceholderPage title="nav.projects" />} />
        <Route path="about" element={<PlaceholderPage title="nav.about" />} />
        <Route path="contact" element={<PlaceholderPage title="nav.contact" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
