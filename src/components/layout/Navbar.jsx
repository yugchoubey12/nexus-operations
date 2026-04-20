import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Menu, X, Moon, Sun } from 'lucide-react'

export default function Navbar({ isDark, setIsDark, onConsult, onCaseStudies, onServices }) {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', fn)
        return () => window.removeEventListener('scroll', fn)
    }, [])

    const NAV_ITEMS = [
        { label: 'Services', action: () => { setMenuOpen(false); onServices() } },
        { label: 'ESG', action: () => { setMenuOpen(false); document.getElementById('esg')?.scrollIntoView({ behavior: 'smooth' }) } },
        { label: 'Case Studies', action: () => { setMenuOpen(false); onCaseStudies() } },
        { label: 'Contact', action: () => { setMenuOpen(false); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) } },
    ]

    // Navbar bg reacts to both scroll AND global dark mode
    const navBg = isDark
        ? scrolled ? 'bg-slate-900/95 backdrop-blur-xl border-b border-slate-700 shadow-lg'
            : 'bg-slate-900/80 backdrop-blur-md border-b border-slate-800'
        : scrolled ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm'
            : 'bg-white/80 backdrop-blur-md border-b border-slate-100'

    const linkCls = isDark
        ? 'text-slate-400 hover:text-emerald-400'
        : 'text-slate-500 hover:text-slate-900'

    const mobileBg = isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'

    const mobileLinkCls = isDark
        ? 'text-slate-400 hover:bg-slate-800 hover:text-white'
        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'

    return (
        <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 inset-x-0 z-40 h-16 transition-all duration-300 ${navBg}`}
        >
            <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">

                {/* Logo */}
                <a href="#" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                    className="flex items-center gap-2.5 group">
                    <div className="w-8 h-8 rounded-lg bg-emerald-400/10 border border-emerald-400/30
                          flex items-center justify-center transition-all duration-300
                          group-hover:bg-emerald-400 group-hover:border-emerald-400">
                        <Zap size={15} className="text-emerald-400 group-hover:text-slate-900 transition-colors duration-300" />
                    </div>
                    <span className={`font-display font-bold text-lg tracking-wide transition-colors duration-300
                            ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        NEXUS <span className="text-emerald-400">OPS</span>
                    </span>
                </a>

                {/* Desktop links */}
                <nav className="hidden md:flex items-center gap-8">
                    {NAV_ITEMS.map(item => (
                        <button key={item.label} onClick={item.action}
                            className={`relative text-sm font-medium py-1 group bg-transparent border-none
                          cursor-pointer transition-colors duration-200 ${linkCls}`}>
                            {item.label}
                            <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-emerald-400 rounded-full
                               group-hover:w-full transition-all duration-300" />
                        </button>
                    ))}
                </nav>

                {/* Right: toggle + CTA */}
                <div className="hidden md:flex items-center gap-3">

                    {/* Dark mode toggle — controls global isDark */}
                    <motion.button
                        onClick={() => setIsDark(d => !d)}
                        whileTap={{ scale: 0.88 }}
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center
                        cursor-pointer transition-all duration-200
                        ${isDark
                                ? 'bg-slate-800 border-slate-600 text-amber-400 hover:bg-slate-700'
                                : 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200'}`}
                        aria-label="Toggle dark mode"
                    >
                        <motion.div
                            initial={false}
                            animate={{ rotate: isDark ? 180 : 0 }}
                            transition={{ duration: 0.35 }}
                        >
                            {isDark ? <Sun size={16} /> : <Moon size={16} />}
                        </motion.div>
                    </motion.button>

                    {/* Book Consultation — always emerald, both modes */}
                    <button onClick={onConsult}
                        className="px-5 py-2.5 rounded-xl bg-emerald-400 text-slate-900
                       font-display font-bold text-sm tracking-wider uppercase
                       hover:bg-emerald-500 transition-all duration-200
                       cursor-pointer border-none"
                        style={{ boxShadow: '0 0 20px rgba(52,211,153,0.40)' }}>
                        Book Consultation
                    </button>
                </div>

                {/* Mobile: toggle + hamburger */}
                <div className="md:hidden flex items-center gap-2">
                    <button onClick={() => setIsDark(d => !d)}
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center
                        cursor-pointer transition-all duration-200
                        ${isDark
                                ? 'bg-slate-800 border-slate-600 text-amber-400'
                                : 'bg-slate-100 border-slate-200 text-slate-500'}`}>
                        {isDark ? <Sun size={14} /> : <Moon size={14} />}
                    </button>
                    <button onClick={() => setMenuOpen(o => !o)}
                        className={`p-2 rounded-lg border-none cursor-pointer bg-transparent transition-colors duration-200
                        ${isDark ? 'text-slate-400 hover:bg-slate-800' : 'text-slate-500 hover:bg-slate-100'}`}>
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className={`md:hidden overflow-hidden border-b ${mobileBg}`}
                    >
                        <div className="px-6 py-4 flex flex-col gap-1">
                            {NAV_ITEMS.map(item => (
                                <button key={item.label} onClick={item.action}
                                    className={`py-2.5 px-3 rounded-lg text-sm font-medium text-left
                              bg-transparent border-none cursor-pointer
                              transition-all duration-200 ${mobileLinkCls}`}>
                                    {item.label}
                                </button>
                            ))}
                            <div className="pt-3 pb-1">
                                <button onClick={() => { setMenuOpen(false); onConsult() }}
                                    className="w-full py-3 rounded-xl bg-emerald-400 text-slate-900
                             font-display font-bold text-sm tracking-wider uppercase
                             border-none cursor-pointer hover:bg-emerald-500 transition-colors">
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