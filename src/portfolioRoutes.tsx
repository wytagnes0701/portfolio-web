import { Route } from 'react-router-dom'
import { AboutPage, ContactPage, MorePage } from './pages/MorePages'
import { EducationPage } from './pages/EducationPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { HomePage } from './pages/HomePage'
import { GalleryPage, ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { YoutubePage } from './pages/YoutubePage'

export const portfolioRoutes = (
  <>
    <Route path="/home" element={<HomePage />} />
    <Route path="/projects" element={<ProjectsPage />} />
    <Route path="/project/:itemId" element={<ProjectDetailPage />} />
    <Route path="/gallery/:itemId" element={<GalleryPage />} />
    <Route path="/experience" element={<ExperiencePage />} />
    <Route path="/education" element={<EducationPage />} />
    <Route path="/youtube" element={<YoutubePage />} />
    <Route path="/more" element={<MorePage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/contact" element={<ContactPage />} />
  </>
)
