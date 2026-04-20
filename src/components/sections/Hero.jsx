import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Menu, X, Moon, Sun } from 'lucide-react'

export default function Navbar({
    isDark, setIsDark,
    onServices, onESG, onCaseStudies, onContact, onConsult,
}) {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', fn)
        return () => window.removeEventListener('scroll', fn)
    }, [])

    // Close mobile menu + fire the action
    const handle = (action) => { setMenuOpen(false); action() }

    const NAV = [
        { label: 'Services', action: onServices },
        { label: 'ESG', action: onESG },
        { label: 'Case Studies', action: onCaseStudies },
        { label: 'Contact', action: onContact },
    ]

    // ── Dynamic classes ────────────────────────────────────────────────────────
    const navBg = isDark
        ? scrolled ? 'bg-slate-900/95 backdrop-blur-xl border-b border-slate-700 shadow-lg'
            : 'bg-slate-900/85 backdrop-blur-md border-b border-slate-800'
        : scrolled ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm'
            : 'bg-white/80 backdrop-blur-md border-b border-slate-100'

    const logoColor = isDark ? 'text-white' : 'text-slate-900'
    const linkColor = isDark ? 'text-slate-400 hover:text-emerald-400'
        : 'text-slate-500 hover:text-slate-900'
    const iconBtn = isDark ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700'
        : 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200'
    const drawerBg = isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
    const drawerLink = isDark ? 'text-slate-300 hover:bg-slate-800 hover:text-white'
        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'

    return (
        <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 inset-x-0 z-40 h-16 transition-all duration-300 ${navBg}`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">

                {/* ── Logo ── */}
                <a href="#"
                    onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                    className="flex items-center gap-2 group shrink-0">
                    <div className="w-8 h-8 rounded-lg bg-emerald-400/10 border border-emerald-400/30
                          flex items-center justify-center transition-all duration-300
                          group-hover:bg-emerald-400 group-hover:border-emerald-400">
                        <Zap size={15} className="text-emerald-400 group-hover:text-slate-900 transition-colors duration-300" />
                    </div>
                    <span className={`font-display font-bold text-lg tracking-wide transition-colors duration-300 ${logoColor}`}>
                        NEXUS <span className="text-emerald-400">OPS</span>
                    </span>
                </a>

                {/* ── Desktop links — hidden on mobile, visible lg+ ── */}
                <nav className="hidden lg:flex items-center gap-8">
                    {NAV.map(item => (
                        <button key={item.label} onClick={() => handle(item.action)}
                            className={`relative text-sm font-medium py-1 group bg-transparent border-none
                          cursor-pointer transition-colors duration-200 ${linkColor}`}>
                            {item.label}
                            <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-emerald-400 rounded-full
                               group-hover:w-full transition-all duration-300" />
                        </button>
                    ))}
                </nav>

                {/* ── Desktop right: dark toggle + CTA ── */}
                <div className="hidden lg:flex items-center gap-3">
                    {/* Dark mode toggle */}
                    <motion.button onClick={() => setIsDark(d => !d)} whileTap={{ scale: 0.88 }}
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center
                        cursor-pointer transition-all duration-200 ${iconBtn}`}
                        aria-label="Toggle dark mode">
                        <motion.div initial={false} animate={{ rotate: isDark ? 180 : 0 }} transition={{ duration: 0.35 }}>
                            {isDark ? <Sun size={16} /> : <Moon size={16} />}
                        </motion.div>
                    </motion.button>
                    {/* CTA — always emerald */}
                    <button onClick={onConsult}
                        className="px-5 py-2.5 rounded-xl bg-emerald-400 text-slate-900 font-display font-bold
                       text-sm tracking-wider uppercase hover:bg-emerald-500 transition-all
                       duration-200 cursor-pointer border-none whitespace-nowrap"
                        style={{ boxShadow: '0 0 20px rgba(52,211,153,0.40)' }}>
                        Book Consultation
                    </button>
                </div>

                {/* ── Mobile right: dark toggle + hamburger ── */}
                <div className="lg:hidden flex items-center gap-2">
                    <button onClick={() => setIsDark(d => !d)}
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center
                        cursor-pointer transition-all duration-200 ${iconBtn}`}>
                        {isDark ? <Sun size={14} /> : <Moon size={14} />}
                    </button>
                    <button onClick={() => setMenuOpen(o => !o)}
                        className={`w-9 h-9 rounded-lg flex items-center justify-center border-none
                        cursor-pointer bg-transparent transition-colors duration-200
                        ${isDark ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'}`}
                        aria-label="Toggle menu">
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* ── Mobile drawer — slides down under navbar ── */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className={`lg:hidden overflow-hidden border-b ${drawerBg}`}
                    >
                        <div className="px-4 py-4 flex flex-col gap-1">
                            {NAV.map(item => (
                                <button key={item.label} onClick={() => handle(item.action)}
                                    className={`w-full text-left py-3 px-4 rounded-xl text-sm font-medium
                              bg-transparent border-none cursor-pointer transition-all duration-200
                              ${drawerLink}`}>
                                    {item.label}
                                </button>
                            ))}
                            {/* Mobile CTA */}
                            <div className="pt-2 pb-1">
                                <button onClick={() => handle(onConsult)}
                                    className="w-full py-3.5 rounded-xl bg-emerald-400 text-slate-900 font-display
                             font-bold text-sm tracking-wider uppercase border-none cursor-pointer
                             hover:bg-emerald-500 transition-colors duration-200"
                                    style={{ boxShadow: '0 0 16px rgba(52,211,153,0.35)' }}>
                                    Book Consultation
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    )
}