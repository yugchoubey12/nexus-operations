// App.jsx — Global controller
// Manages: darkMode, all modal state, scroll helpers
// EmailJS is initialised here at app startup

import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import BentoGrid from './components/sections/BentoGrid'
import ESGSimulator from './components/sections/ESGSimulator'
import ConsultationModal from './components/ui/ConsultationModal'
import CaseStudiesModal from './components/ui/CaseStudiesModal'

// ── Initialise EmailJS once at app load ───────────────────────────────────────
// Replace with your actual Public Key from emailjs.com → Account → API Keys


export default function App() {
  const [isDark, setIsDark] = useState(false)
  const [consultOpen, setConsultOpen] = useState(false)
  const [caseStudiesOpen, setCaseStudiesOpen] = useState(false)

  // Sync <html class="dark"> so Tailwind dark: utilities fire everywhere
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen transition-colors duration-300
                    bg-white text-slate-900
                    dark:bg-slate-900 dark:text-slate-100">
      <Navbar
        isDark={isDark}
        setIsDark={setIsDark}
        onServices={() => scrollTo('services')}
        onESG={() => scrollTo('esg')}
        onCaseStudies={() => setCaseStudiesOpen(true)}
        onContact={() => setConsultOpen(true)}
        onConsult={() => setConsultOpen(true)}
      />

      <main>
        <Hero isDark={isDark} onConsult={() => setConsultOpen(true)} />
        <BentoGrid
          isDark={isDark}
          onConsult={() => setConsultOpen(true)}
          onCaseStudies={() => setCaseStudiesOpen(true)}
        />
        <ESGSimulator
          isDark={isDark}
          onConsult={() => setConsultOpen(true)}
        />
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