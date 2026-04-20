import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react'

// ── Strict email regex + personal domain block ────────────────────────────────
const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/
const PERSONAL = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'yahoo.in']

function validateEmail(val) {
    if (!val) return { ok: false, msg: '' }
    if (!EMAIL_REGEX.test(val)) return { ok: false, msg: 'Invalid email format.' }
    const domain = val.split('@')[1]?.toLowerCase()
    if (PERSONAL.includes(domain)) return { ok: false, msg: 'Please use your work email.' }
    return { ok: true, msg: '' }
}

const PAIN_POINTS = [
    { id: 'logistics', label: 'Logistics Delay', desc: 'Late deliveries, poor route visibility', icon: '🚛' },
    { id: 'esg', label: 'ESG Compliance', desc: 'Carbon reporting, sustainability gaps', icon: '🌿' },
    { id: 'inventory', label: 'Inventory Waste', desc: 'Excess stock, stockouts, poor forecasting', icon: '📦' },
]
const REVENUE_BANDS = [
    '< ₹1 Crore', '₹1–5 Crore', '₹5–25 Crore',
    '₹25–100 Crore', '₹100–500 Crore', '₹500 Crore+',
]

function Steps({ current, total, isDark }) {
    return (
        <div className="flex items-center gap-2 mb-6">
            {Array.from({ length: total }).map((_, i) => (
                <div key={i} className="flex items-center gap-2">
                    <motion.div
                        animate={{ background: i <= current ? '#10b981' : isDark ? '#1e293b' : '#e2e8f0', scale: i === current ? 1.12 : 1 }}
                        transition={{ duration: 0.3 }}
                        className="w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold"
                        style={{ color: i <= current ? '#fff' : isDark ? '#475569' : '#94a3b8' }}
                    >
                        {i < current ? <CheckCircle size={13} /> : i + 1}
                    </motion.div>
                    {i < total - 1 && (
                        <motion.div
                            animate={{ background: i < current ? '#10b981' : isDark ? '#1e293b' : '#e2e8f0' }}
                            className="h-0.5 w-8 rounded-full" transition={{ duration: 0.4 }}
                        />
                    )}
                </div>
            ))}
            <span className={`font-mono text-xs ml-2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                Step {current + 1} of {total}
            </span>
        </div>
    )
}

function Processing({ isDark }) {
    return (
        <div className="flex flex-col items-center gap-5 py-8">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-14 h-14 rounded-full border-4"
                style={{ borderColor: isDark ? '#1e293b' : '#f1f5f9', borderTopColor: '#10b981' }} />
            <motion.p animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }}
                className="font-mono text-sm text-emerald-500 tracking-wider">
                Analysing your operational profile…
            </motion.p>
            <div className="w-full flex flex-col gap-2.5">
                {['Supply Chain Index', 'ESG Risk Score', 'Cost Opportunity'].map((label, i) => (
                    <div key={label}>
                        <div className={`flex justify-between font-mono text-xs mb-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                            <span>{label}</span><span>Computing…</span>
                        </div>
                        <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                            <motion.div className="h-full rounded-full bg-emerald-400"
                                initial={{ width: '0%' }} animate={{ width: '100%' }}
                                transition={{ duration: 1.5, delay: i * 0.3, ease: 'easeInOut' }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

function Success({ onClose, isDark }) {
    const txt = isDark ? 'text-white' : 'text-slate-900'
    const sub = isDark ? 'text-slate-400' : 'text-slate-500'
    return (
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5 py-6 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 220, damping: 14 }}
                className="w-16 h-16 rounded-full bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center">
                <CheckCircle size={32} className="text-emerald-400" />
            </motion.div>
            <div>
                <div className="font-mono text-xs text-emerald-500 tracking-[0.2em] uppercase mb-2">
                    ● Digital Twin Analysis Complete
                </div>
                <h3 className={`font-display font-bold text-2xl leading-snug ${txt}`}>
                    Your strategy brief<br />is being prepared.
                </h3>
            </div>
            <p className={`text-sm leading-relaxed max-w-[34ch] ${sub}`}>
                Our lead consultant will reach out within{' '}
                <span className={`font-medium ${txt}`}>24 hours</span>{' '}
                with a personalised operational roadmap.
            </p>
            <button onClick={onClose}
                className="w-full py-3 rounded-xl bg-emerald-400 text-slate-900 font-display font-bold
                   tracking-wider uppercase text-sm hover:bg-emerald-500 transition-colors
                   duration-200 cursor-pointer border-none">
                Close
            </button>
        </motion.div>
    )
}

const slide = { enter: { opacity: 0, x: 36 }, center: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -36 } }

export default function ConsultationModal({ isOpen, onClose, isDark }) {
    const [step, setStep] = useState(0)
    const [status, setStatus] = useState('idle')
    const [painPoint, setPain] = useState(null)
    const [revenue, setRevenue] = useState(2)
    const [email, setEmail] = useState('')
    const [touched, setTouched] = useState(false)

    const ev = validateEmail(email)
    const showErr = touched && !ev.ok && email.length > 0

    const reset = () => {
        setStep(0); setStatus('idle'); setPain(null)
        setRevenue(2); setEmail(''); setTouched(false)
    }
    const handleClose = () => { onClose(); setTimeout(reset, 400) }
    const submit = () => {
        if (!ev.ok) { setTouched(true); return }
        setStatus('processing')
        setTimeout(() => setStatus('done'), 3000)
    }

    // Theme tokens
    const panel = isDark ? 'bg-[#0D1526] border-slate-700' : 'bg-white border-slate-200'
    const head = isDark ? 'text-white' : 'text-slate-900'
    const body = isDark ? 'text-slate-400' : 'text-slate-500'
    const card = isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-200'
    const trackBg = isDark ? '#1e293b' : '#e2e8f0'
    const btnBack = `flex-1 py-3 rounded-xl border font-display font-bold text-sm flex items-center
                  justify-center gap-2 cursor-pointer transition-all duration-200 bg-transparent
                  ${isDark ? 'border-slate-700 text-slate-400 hover:bg-slate-800'
            : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`

    const selStyle = (active) => active
        ? { borderColor: '#10b981', background: isDark ? 'rgba(16,185,129,0.09)' : 'rgba(16,185,129,0.05)', boxShadow: '0 0 0 2px rgba(16,185,129,0.20)' }
        : { borderColor: isDark ? '#1e293b' : '#e2e8f0' }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50" />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.93, y: 24 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.93, y: 24 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none"
                    >
                        <div className={`pointer-events-auto w-full max-w-md rounded-2xl shadow-2xl border
                             p-7 relative overflow-hidden transition-colors duration-300 ${panel}`}>

                            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r
                              from-transparent via-emerald-400 to-transparent" />

                            <button onClick={handleClose}
                                className={`absolute top-4 right-4 p-1.5 rounded-lg border-none cursor-pointer
                            bg-transparent transition-all duration-200
                            ${isDark ? 'text-slate-500 hover:bg-slate-800 hover:text-white'
                                        : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'}`}>
                                <X size={17} />
                            </button>

                            {status === 'idle' && (
                                <div className="mb-5">
                                    <div className="font-mono text-[0.65rem] text-emerald-500 tracking-[0.25em] uppercase mb-1.5">
                                        ● Nexus Diagnostic Intake
                                    </div>
                                    <h2 className={`font-display font-bold text-2xl ${head}`}>Let's build your strategy.</h2>
                                    <div className="mt-4"><Steps current={step} total={3} isDark={isDark} /></div>
                                </div>
                            )}

                            {status === 'idle' && (
                                <AnimatePresence mode="wait">

                                    {step === 0 && (
                                        <motion.div key="s0" variants={slide} initial="enter" animate="center" exit="exit"
                                            transition={{ duration: 0.24, ease: 'easeInOut' }}>
                                            <p className={`text-sm mb-4 ${body}`}>What is your biggest operational headache?</p>
                                            <div className="flex flex-col gap-3">
                                                {PAIN_POINTS.map(p => (
                                                    <button key={p.id} onClick={() => setPain(p.id)}
                                                        className="flex items-center gap-4 p-4 rounded-xl border text-left
                                       w-full cursor-pointer bg-transparent transition-all duration-200"
                                                        style={selStyle(painPoint === p.id)}>
                                                        <span className="text-2xl">{p.icon}</span>
                                                        <div className="flex-1">
                                                            <div className={`font-display font-bold text-sm ${head}`}>{p.label}</div>
                                                            <div className={`text-xs ${body}`}>{p.desc}</div>
                                                        </div>
                                                        {painPoint === p.id && <CheckCircle size={16} className="text-emerald-400 shrink-0" />}
                                                    </button>
                                                ))}
                                            </div>
                                            <button onClick={() => setStep(1)} disabled={!painPoint}
                                                className="mt-5 w-full py-3 rounded-xl font-display font-bold text-sm
                                   tracking-wider uppercase flex items-center justify-center gap-2
                                   transition-all duration-200 border-none"
                                                style={{
                                                    background: painPoint ? '#34d399' : trackBg,
                                                    color: painPoint ? '#0f172a' : isDark ? '#475569' : '#94a3b8',
                                                    cursor: painPoint ? 'pointer' : 'not-allowed',
                                                }}>
                                                Continue <ChevronRight size={16} />
                                            </button>
                                        </motion.div>
                                    )}

                                    {step === 1 && (
                                        <motion.div key="s1" variants={slide} initial="enter" animate="center" exit="exit"
                                            transition={{ duration: 0.24, ease: 'easeInOut' }}>
                                            <p className={`text-sm mb-4 ${body}`}>What is your estimated annual revenue?</p>
                                            <div className={`text-center mb-5 p-5 rounded-xl border ${card}`}>
                                                <div className="font-mono text-xs text-slate-400 tracking-widest uppercase mb-1">Selected Band</div>
                                                <div className="font-display font-bold text-2xl text-emerald-500">{REVENUE_BANDS[revenue]}</div>
                                            </div>
                                            <input type="range" min={0} max={REVENUE_BANDS.length - 1} step={1} value={revenue}
                                                onChange={e => setRevenue(Number(e.target.value))}
                                                className="w-full h-2 rounded-full appearance-none cursor-pointer mb-1"
                                                style={{ background: `linear-gradient(90deg,#10b981 ${(revenue / (REVENUE_BANDS.length - 1)) * 100}%,${trackBg} ${(revenue / (REVENUE_BANDS.length - 1)) * 100}%)` }} />
                                            <div className={`flex justify-between font-mono text-[0.6rem] mb-4 ${body}`}>
                                                <span>Startup</span><span>Enterprise</span>
                                            </div>
                                            <div className="grid grid-cols-3 gap-2">
                                                {REVENUE_BANDS.map((band, i) => (
                                                    <button key={band} onClick={() => setRevenue(i)}
                                                        className="py-1.5 px-2 rounded-lg font-mono text-[0.6rem] border
                                       cursor-pointer bg-transparent transition-all duration-150 text-center"
                                                        style={{
                                                            borderColor: revenue === i ? '#10b981' : isDark ? '#1e293b' : '#e2e8f0',
                                                            background: revenue === i ? 'rgba(16,185,129,0.10)' : 'transparent',
                                                            color: revenue === i ? '#10b981' : isDark ? '#475569' : '#94a3b8',
                                                        }}>
                                                        {band}
                                                    </button>
                                                ))}
                                            </div>
                                            <div className="flex gap-3 mt-5">
                                                <button onClick={() => setStep(0)} className={btnBack}><ChevronLeft size={16} /> Back</button>
                                                <button onClick={() => setStep(2)}
                                                    className="flex-[2] py-3 rounded-xl bg-emerald-400 text-slate-900 font-display
                                     font-bold text-sm tracking-wider uppercase hover:bg-emerald-500
                                     transition-all duration-200 flex items-center justify-center gap-2
                                     cursor-pointer border-none">
                                                    Continue <ChevronRight size={16} />
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}

                                    {step === 2 && (
                                        <motion.div key="s2" variants={slide} initial="enter" animate="center" exit="exit"
                                            transition={{ duration: 0.24, ease: 'easeInOut' }}>
                                            <p className={`text-sm mb-4 ${body}`}>Where should we send your Strategy Brief?</p>

                                            {/* Profile summary */}
                                            <div className={`rounded-xl border p-4 mb-5 font-mono text-xs space-y-1.5
                                       ${isDark ? 'bg-slate-800 border-slate-700 text-slate-400'
                                                    : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                                                <div className="text-emerald-500 font-semibold mb-2">YOUR PROFILE</div>
                                                <div>▸ Focus: <span className={head}>{PAIN_POINTS.find(p => p.id === painPoint)?.label}</span></div>
                                                <div>▸ Revenue: <span className={head}>{REVENUE_BANDS[revenue]}</span></div>
                                            </div>

                                            {/* Email input */}
                                            <div className="flex flex-col gap-1.5 mb-2">
                                                <label className="font-mono text-xs text-slate-400 tracking-wider uppercase">
                                                    Work Email *
                                                </label>
                                                <input
                                                    type="email"
                                                    placeholder="you@company.com"
                                                    value={email}
                                                    onChange={e => { setEmail(e.target.value); setTouched(true) }}
                                                    onBlur={() => setTouched(true)}
                                                    className="w-full px-4 py-3 rounded-xl text-sm outline-none
                                     transition-all duration-200 font-body"
                                                    style={{
                                                        border: `1.5px solid ${showErr ? '#ef4444' : ev.ok ? '#10b981' : isDark ? '#1e293b' : '#e2e8f0'}`,
                                                        background: isDark ? '#0f172a' : '#fff',
                                                        color: isDark ? '#f1f5f9' : '#0f172a',
                                                        boxShadow: ev.ok ? '0 0 0 3px rgba(16,185,129,0.12)'
                                                            : showErr ? '0 0 0 3px rgba(239,68,68,0.10)' : 'none',
                                                    }}
                                                />

                                                {/* ── Error message ── shown when touched + invalid */}
                                                <AnimatePresence>
                                                    {showErr && (
                                                        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                                                            exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18 }}
                                                            className="font-mono text-xs text-red-400 flex items-center gap-1">
                                                            ✕ {ev.msg || 'Invalid email format.'}
                                                        </motion.p>
                                                    )}
                                                </AnimatePresence>

                                                {/* ── Valid message ── */}
                                                <AnimatePresence>
                                                    {ev.ok && (
                                                        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                                                            exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18 }}
                                                            className="font-mono text-xs text-emerald-500 flex items-center gap-1">
                                                            ✓ Looks good
                                                        </motion.p>
                                                    )}
                                                </AnimatePresence>
                                            </div>

                                            <div className="flex gap-3 mt-5">
                                                <button onClick={() => setStep(1)} className={btnBack}><ChevronLeft size={16} /> Back</button>

                                                {/* Submit — DISABLED until email is valid */}
                                                <button onClick={submit} disabled={!ev.ok}
                                                    className="flex-[2] py-3 rounded-xl font-display font-bold text-sm
                                     tracking-wider uppercase flex items-center justify-center
                                     transition-all duration-200 border-none"
                                                    style={{
                                                        background: ev.ok ? '#34d399' : trackBg,
                                                        color: ev.ok ? '#0f172a' : isDark ? '#475569' : '#94a3b8',
                                                        cursor: ev.ok ? 'pointer' : 'not-allowed',
                                                        boxShadow: ev.ok ? '0 0 20px rgba(52,211,153,0.35)' : 'none',
                                                    }}>
                                                    Get My Strategy →
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            )}

                            {status === 'processing' && <Processing isDark={isDark} />}
                            {status === 'done' && <Success onClose={handleClose} isDark={isDark} />}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}