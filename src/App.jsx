import { useState, useEffect } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import BentoGrid from './components/sections/BentoGrid'
import ESGSimulator from './components/sections/ESGSimulator'
import ConsultationModal from './components/ui/ConsultationModal'
import CaseStudiesModal from './components/ui/CaseStudiesModal'

export default function App() {
  const [isDark, setIsDark] = useState(false)
  const [consultOpen, setConsultOpen] = useState(false)
  const [caseStudiesOpen, setCaseStudiesOpen] = useState(false)

  // Sync isDark to <html class="dark"> so Tailwind dark: utilities work everywhere
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  const scrollToServices = () => {
    const el = document.getElementById('services')
    if (el) window.scrollTo({ top: el.offsetTop - 64, behavior: 'smooth' })
  }

  return (
    <div className={`
      min-h-screen transition-colors duration-300
      ${isDark ? 'bg-slate-900 text-slate-100' : 'bg-white text-slate-900'}
    `}>
      <Navbar
        isDark={isDark}
        setIsDark={setIsDark}
        onConsult={() => setConsultOpen(true)}
        onCaseStudies={() => setCaseStudiesOpen(true)}
        onServices={scrollToServices}
      />

      <main>
        {/* Hero expects "dark" not "isDark" */}
        <Hero dark={isDark} onConsult={() => setConsultOpen(true)} />
        <BentoGrid isDark={isDark} />
        <ESGSimulator isDark={isDark} />
      </main>

      <Footer isDark={isDark} />

      <ConsultationModal
        isOpen={consultOpen}
        onClose={() => setConsultOpen(false)}
        isDark={isDark}
      />
      <CaseStudiesModal
        isOpen={caseStudiesOpen}
        onClose={() => setCaseStudiesOpen(false)}
        isDark={isDark}
      />
    </div>
  )
}