import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight, ChevronDown, Activity, Globe, Zap } from 'lucide-react'

// ── Scan-Line ─────────────────────────────────────────────────────────────────
function ScanLine() {
    return (
        <motion.div
            className="absolute inset-x-0 h-px pointer-events-none z-10"
            style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(16,185,129,0.55) 40%, rgba(56,189,248,0.55) 60%, transparent 100%)',
                boxShadow: '0 0 10px rgba(16,185,129,0.35)',
            }}
            initial={{ top: '0%', opacity: 0 }}
            animate={{ top: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 6, repeat: Infinity, repeatDelay: 3, ease: 'linear', times: [0, 0.02, 0.98, 1] }}
        />
    )
}

// ── Dot Grid ──────────────────────────────────────────────────────────────────
function DotGrid({ dark }) {
    return (
        <div className="absolute inset-0 pointer-events-none"
            style={{
                backgroundImage: `radial-gradient(circle, ${dark ? 'rgba(148,163,184,0.13)' : 'rgba(15,23,42,0.09)'} 1px, transparent 1px)`,
                backgroundSize: '26px 26px',
                WebkitMaskImage: 'radial-gradient(ellipse 90% 90% at 50% 50%, black 40%, transparent 100%)',
                maskImage: 'radial-gradient(ellipse 90% 90% at 50% 50%, black 40%, transparent 100%)',
            }} />
    )
}

// ── Magnetic Button — exported so Navbar can reuse the style ──────────────────
export function MagneticButton({ children, onClick, href, className = '' }) {
    const ref = useRef(null)
    const rawX = useMotionValue(0)
    const rawY = useMotionValue(0)
    const x = useSpring(rawX, { stiffness: 150, damping: 14 })
    const y = useSpring(rawY, { stiffness: 150, damping: 14 })
    const [hovered, setHovered] = useState(false)

    const Tag = href ? 'a' : 'button'

    return (
        <motion.div style={{ x, y, display: 'inline-block', position: 'relative' }}>
            {/* Pulse ring */}
            <motion.div
                className="absolute inset-0 rounded-xl pointer-events-none"
                animate={hovered
                    ? { boxShadow: ['0 0 0 0px rgba(52,211,153,0.5)', '0 0 0 14px rgba(52,211,153,0)', '0 0 0 0px rgba(52,211,153,0.5)'] }
                    : { boxShadow: '0 0 0 0px rgba(52,211,153,0)' }
                }
                transition={{ duration: 1.1, repeat: Infinity }}
            />
            <Tag
                ref={ref}
                href={href}
                onClick={onClick}
                onMouseMove={e => {
                    const r = ref.current.getBoundingClientRect()
                    rawX.set((e.clientX - (r.left + r.width / 2)) * 0.28)
                    rawY.set((e.clientY - (r.top + r.height / 2)) * 0.28)
                }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => { rawX.set(0); rawY.set(0); setHovered(false) }}
                className={`relative inline-flex items-center gap-3 px-8 py-4 rounded-xl
                    bg-emerald-400 text-slate-900 overflow-hidden cursor-pointer
                    font-display font-bold text-base tracking-wider uppercase
                    border-none outline-none ${className}`}
                style={{
                    boxShadow: hovered
                        ? '0 0 40px rgba(52,211,153,0.65), 0 6px 24px rgba(52,211,153,0.35)'
                        : '0 0 24px rgba(52,211,153,0.40), 0 4px 12px rgba(52,211,153,0.20)',
                    transition: 'box-shadow 0.3s ease, background 0.2s ease',
                }}
            >
                <span className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.35) 50%, transparent 65%)',
                        transform: hovered ? 'translateX(200%)' : 'translateX(-100%)',
                        transition: 'transform 0.55s ease',
                    }} />
                {children}
                <ArrowRight size={18} style={{ transform: hovered ? 'translateX(3px)' : 'translateX(0)', transition: 'transform 0.2s ease' }} />
            </Tag>
        </motion.div>
    )
}

// ── Stat Badge ────────────────────────────────────────────────────────────────
function StatBadge({ icon: Icon, value, label, color, dark }) {
    return (
        <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}
            className={`flex items-center gap-3 px-5 py-3.5 rounded-xl border shadow-sm cursor-default
                  transition-all duration-300
                  ${dark ? 'bg-slate-800/70 border-slate-700/60 hover:border-slate-600'
                    : 'bg-white/80 backdrop-blur-sm border-slate-200 hover:shadow-md'}`}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: `${color}18` }}>
                <Icon size={16} style={{ color }} />
            </div>
            <div>
                <div className={`font-mono font-semibold text-sm ${dark ? 'text-white' : 'text-slate-900'}`}>{value}</div>
                <div className={`text-xs ${dark ? 'text-slate-400' : 'text-slate-400'}`}>{label}</div>
            </div>
        </motion.div>
    )
}

// ── Stagger variants ──────────────────────────────────────────────────────────
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.10 } } }
const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } } }

// ── Hero ──────────────────────────────────────────────────────────────────────
export default function Hero({ onConsult, dark }) {
    return (
        <section id="home"
            className={`relative min-h-screen flex flex-col items-center justify-center
                  overflow-hidden pt-16 transition-colors duration-300
                  ${dark ? 'bg-[#050A18]' : 'bg-slate-50'}`}>

            <DotGrid dark={dark} />
            <ScanLine />

            {/* Color orbs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-32 -left-24 w-[55vw] h-[55vw] rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(52,211,153,0.10) 0%, transparent 65%)', animation: 'orbFloat 11s ease-in-out infinite' }} />
                <div className="absolute -bottom-32 -right-24 w-[45vw] h-[45vw] rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.07) 0%, transparent 65%)', animation: 'orbFloat 14s ease-in-out infinite reverse' }} />
            </div>

            <style>{`
        @keyframes orbFloat {
          0%,100% { transform:translate(0,0) scale(1); }
          33%      { transform:translate(28px,-22px) scale(1.05); }
          66%      { transform:translate(-18px,16px) scale(0.97); }
        }
      `}</style>

            {/* Content */}
            <motion.div variants={stagger} initial="hidden" animate="show"
                className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6">

                {/* Mono tag */}
                <motion.div variants={fadeUp}>
                    <span className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border
                            font-mono text-[0.68rem] text-emerald-500 tracking-[0.22em] uppercase shadow-sm
                            ${dark ? 'border-emerald-400/20 bg-emerald-400/5'
                            : 'border-emerald-400/30 bg-white/70 backdrop-blur-sm'}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Digital Twin Operations Platform
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    </span>
                </motion.div>

                {/* Headline */}
                <motion.h1 variants={fadeUp}
                    className={`font-display font-bold leading-none tracking-tight
                      ${dark ? 'text-white' : 'text-slate-900'}`}
                    style={{ fontSize: 'clamp(3rem,9vw,6.5rem)' }}>
                    NEXUS<br />
                    <span className="text-transparent bg-clip-text"
                        style={{ backgroundImage: 'linear-gradient(90deg,#10b981,#38bdf8)' }}>
                        OPERATIONS
                    </span>
                </motion.h1>

                {/* Sub */}
                <motion.p variants={fadeUp}
                    className={`max-w-[42ch] text-lg leading-relaxed
                      ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Industrial-grade supply chain intelligence. We transform procurement,
                    logistics, and ESG performance through data-driven consultancy.
                </motion.p>

                {/* CTAs */}
                <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-4 pt-1">
                    <MagneticButton onClick={onConsult}>Begin Consultation</MagneticButton>
                    <a href="#services"
                        className={`font-mono text-sm underline underline-offset-4 transition-colors duration-200
                         ${dark ? 'text-slate-500 hover:text-emerald-400'
                                : 'text-slate-400 hover:text-emerald-500'}`}>
                        Explore Services →
                    </a>
                </motion.div>

                {/* Stats */}
                <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-3 pt-4">
                    <StatBadge icon={Zap} value="40%" label="Avg Cost Reduction" color="#10b981" dark={dark} />
                    <StatBadge icon={Globe} value="18 Countries" label="Global Operations" color="#38bdf8" dark={dark} />
                    <StatBadge icon={Activity} value="99.4%" label="SLA Compliance" color="#10b981" dark={dark} />
                </motion.div>

                {/* Trusted by */}
                <motion.div variants={fadeUp} className="pt-4 flex flex-col items-center gap-3">
                    <p className="font-mono text-[0.65rem] text-slate-400 tracking-[0.3em] uppercase">Trusted by</p>
                    <div className="flex items-center gap-8 select-none">
                        {['TATA', 'MAHINDRA', 'RELIANCE', 'L&T', 'INFOSYS'].map(n => (
                            <span key={n} className={`font-display font-bold text-xs tracking-widest
                                        transition-colors duration-200
                                        ${dark ? 'text-slate-600 hover:text-slate-400'
                                    : 'text-slate-300 hover:text-slate-500'}`}>{n}</span>
                        ))}
                    </div>
                </motion.div>
            </motion.div>

            {/* Scroll cue */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
                className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1
                    pointer-events-none ${dark ? 'text-slate-600' : 'text-slate-300'}`}>
                <span className="font-mono text-[0.6rem] tracking-[0.3em] uppercase">Scroll</span>
                <ChevronDown size={15} className="animate-bounce" />
            </motion.div>
        </section>
    )
}