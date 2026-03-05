import { AnimatePresence } from 'framer-motion'
import usePortfolioStore from './store/portfolioStore'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Education from './components/sections/Education'
import Certificates from './components/sections/Certificates'
import Projects from './components/sections/Projects'
import Skills from './components/sections/Skills'
import AiChat from './components/sections/AiChat'
import Contact from './components/sections/Contact'
import AdminLogin from './admin/AdminLogin'
import AdminPanel from './admin/AdminPanel'
import RemoveMode from './admin/RemoveMode'
import AdminToggle from './admin/AdminToggle'
import Toast from './components/ui/Toast'

export default function App() {
  const sections = usePortfolioStore((s) => s.sections)

  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      <Navbar />

      <AnimatePresence>
        <RemoveMode />
      </AnimatePresence>

      <main>
        {sections.hero && <Hero />}
        {sections.about && <About />}
        {sections.education && <Education />}
        {sections.certificates && <Certificates />}
        {sections.projects && <Projects />}
        {sections.skills && <Skills />}
        {sections.contact && <Contact />}
      </main>

      <Footer />

      <AiChat />
      <AdminLogin />
      <AdminPanel />
      <AdminToggle />
      <Toast />
    </div>
  )
}
