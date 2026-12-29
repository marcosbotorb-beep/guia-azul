import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { GoatCounter } from './components/GoatCounter'
import { Layout } from './components/Layout'
import { ScrollToTop } from './components/ScrollToTop'
import { SeoHead } from './components/SeoHead'
import { AboutPage } from './pages/AboutPage'
import { AidsPage } from './pages/AidsPage'
import { ArticlePage } from './pages/ArticlePage'
import { AskPage } from './pages/AskPage'
import { ContactPage } from './pages/ContactPage'
import { CoursesPage } from './pages/CoursesPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ResourcesPage } from './pages/ResourcesPage'
import { SectionPage } from './pages/SectionPage'
import { TipsPage } from './pages/TipsPage'
import { VideosPage } from './pages/VideosPage'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <BrowserRouter basename={basename || undefined}>
      <SeoHead />
      <GoatCounter />
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/dia-a-dia" element={<SectionPage category="dia-a-dia" />} />
          <Route path="/colegio" element={<SectionPage category="colegio" />} />
          <Route path="/ayudas" element={<AidsPage />} />
          <Route path="/cursos" element={<CoursesPage />} />
          <Route path="/consejos" element={<TipsPage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/recursos" element={<ResourcesPage />} />
          <Route path="/pregunta" element={<AskPage />} />
          <Route path="/asistente" element={<AskPage />} />
          <Route path="/sobre-mi" element={<AboutPage />} />
          <Route path="/sobre-este-proyecto" element={<AboutPage />} />
          <Route path="/contacto" element={<ContactPage />} />
          <Route path="/articulos/:slug" element={<ArticlePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
