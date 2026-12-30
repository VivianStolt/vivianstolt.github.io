import { Route, Routes } from 'react-router'
import { Layout } from './layout/Layout.tsx'
import { About } from './pages/About.tsx'
import { CaseStudy } from './pages/CaseStudy.tsx'
import { Contact } from './pages/Contact.tsx'
import { Home } from './pages/Home.tsx'
import { NotFound } from './pages/NotFound.tsx'
import { Projects } from './pages/Projects.tsx'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<CaseStudy />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
