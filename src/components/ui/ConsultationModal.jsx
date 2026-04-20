// ConsultationModal.jsx — 3-step Diagnostic Intake Form
// Step 1: Pain point selection → Step 2: Revenue slider → Step 3: Email input
// Success state: "Digital Twin Analysis Complete" with processing animation

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, Loader, ChevronRight, ChevronLeft } from 'lucide-react'

// ── Pain point options ────────────────────────────────────────────────────────
const PAIN_POINTS = [
    { id: 'logistics', label: 'Logistics Delay', desc: 'Late deliveries, poor route visibility', icon: '🚛' },
    { id: 'esg', label: 'ESG Compliance', desc: 'Carbon reporting, sustainability gaps', icon: '🌿' },
    { id: 'inventory', label: 'Inventory Waste', desc: 'Excess stock, stockouts, poor forecasting', icon: '📦' },
]

// ── Revenue bands ─────────────────────────────────────────────────────────────
const REVENUE_BANDS = [
    '< ₹1 Crore', '₹1–5 Crore', '₹5–25 Crore',
    '₹25–100 Crore', '₹100–500 Crore', '₹500 Crore+'
]

// ── Step indicator ────────────────────────────────────────────────────────────
function Steps({ current, total }) {
    return (
        <div className="flex items-center gap-2 mb-6">
            {Array.from({ length: total }).map((_, i) => (
                <div key={i} className="flex items-center gap-2">
                    <motion.div
                        animate={{
                            background: i < current ? '#10b981' :
                                i === current ? '#10b981' : '#e2e8f0',
                            scale: i === current ? 1.15 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                        className="w-7 h-7 rounded-full flex items-center justify-center
                       font-mono text-xs font-bold"
                        style={{ color: i <= current ? '#fff' : '#94a3b8' }}
                    >
                        {i < current ? <CheckCircle size={14} /> : i + 1}
                    </motion.div>
                    {i < total - 1 && (
                        <motion.div
                            animate={{ background: i < current ? '#10b981' : '#e2e8f0' }}
                            className="h-0.5 w-8 rounded-full"
                            transition={{ duration: 0.4 }}
                        />
                    )}
                </div>
            ))}
            <span className="font-mono text-xs text-slate-400 ml-2">
                Step {current + 1} of {total}
            </span>
        </div>
    )
}

// ── Processing animation ──────────────────────────────────────────────────────
function ProcessingScreen() {
    return (
        <div className="flex flex-col items-center justify-center gap-5 py-8">
            {/* Spinning ring */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-14 h-14 rounded-full border-4 border-slate-100"
                style={{ borderTopColor: '#10b981' }}
            />
            {/* Pulsing label */}
            <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="font-mono text-sm text-emerald-500 tracking-wider">
                Analysing your operational profile...
            </motion.p>
            {/* Fake progress bars */}
            <div className="w-full flex flex-col gap-2 mt-2">
                {['Supply Chain Index', 'ESG Risk Score', 'Cost Opportunity'].map((label, i) => (
                    <div key={label}>
                        <div className="flex justify-between font-mono text-xs text-slate-400 mb-1">
                            <span>{label}</span><span>Computing…</span>
                        </div>
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full rounded-full bg-emerald-400"
                                initial={{ width: '0%' }}
                                animate={{ width: ['0%', '100%'] }}
                                transition={{ duration: 1.5, delay: i * 0.3, ease: 'easeInOut' }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

// ── Success screen ────────────────────────────────────────────────────────────
function SuccessScreen({ onClose }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center gap-5 py-6 text-center"
        >
            {/* Green check */}
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 220, damping: 14 }}
                className="w-16 h-16 rounded-full bg-emerald-400/15 border border-emerald-400/30
                   flex items-center justify-center"
            >
                <CheckCircle size={32} className="text-emerald-400" />
            </motion.div>

            {/* Headline */}
            <div>
                <div className="font-mono text-xs text-emerald-500 tracking-[0.2em] uppercase mb-2">
                    ● Digital Twin Analysis Complete
                </div>
                <h3 className="font-display font-bold text-2xl text-slate-900 leading-snug">
                    Your strategy brief<br />is being prepared.
                </h3>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-[34ch]">
                Our lead consultant will reach out within{' '}
                <span className="text-slate-700 font-medium">24 hours</span>{' '}
                with a personalised operational roadmap based on your profile.
            </p>

            {/* Summary box */}
            <div className="w-full bg-slate-50 rounded-xl border border-slate-200 p-4
                      font-mono text-xs text-slate-400 text-left space-y-1.5">
                <div className="text-emerald-500 font-semibold mb-2">DIAGNOSTIC SUMMARY</div>
                <div>▸ Profile ingested successfully</div>
                <div>▸ Priority area flagged for analysis</div>
                <div>▸ Revenue band mapped to service tier</div>
                <div>▸ Consultant assignment: <span className="text-slate-700">Pending</span></div>
            </div>

            <button
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-emerald-400 text-slate-900
                   font-display font-bold tracking-wider uppercase text-sm
                   hover:bg-emerald-500 transition-colors duration-200"
            >
                Close
            </button>
        </motion.div>
    )
}

// ── Main Modal ────────────────────────────────────────────────────────────────
export default function ConsultationModal({ isOpen, onClose }) {
    const [step, setStep] = useState(0)   // 0, 1, 2
    const [status, setStatus] = useState('idle') // idle | processing | done
    const [painPoint, setPainPoint] = useState(null)
    const [revenue, setRevenue] = useState(2)   // index into REVENUE_BANDS
    const [email, setEmail] = useState('')
    const [emailErr, setEmailErr] = useState('')

    const reset = () => {
        setStep(0); setStatus('idle')
        setPainPoint(null); setRevenue(2); setEmail(''); setEmailErr('')
    }

    const handleClose = () => { onClose(); setTimeout(reset, 400) }

    const next = () => setStep(s => s + 1)
    const back = () => setStep(s => s - 1)

    const submit = () => {
        if (!email.includes('@') || !email.includes('.')) {
            setEmailErr('Please enter a valid work email.'); return
        }
        setStatus('processing')
        // Simulate 3s processing then show success
        setTimeout(() => setStatus('done'), 3000)
    }

    const slideVariants = {
        enter: { opacity: 0, x: 40 },
        center: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -40 },
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
                    />

                    {/* Panel */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.94, y: 20 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none"
                    >
                        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-7 pointer-events-auto
                            border border-slate-200 relative overflow-hidden">

                            {/* Green top accent */}
                            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r
                              from-transparent via-emerald-400 to-transparent" />

                            {/* Close */}
                            <button onClick={handleClose}
                                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400
                                 hover:bg-slate-100 hover:text-slate-700 transition-all duration-200">
                                <X size={17} />
                            </button>

                            {/* Header */}
                            {status === 'idle' && (
                                <div className="mb-5">
                                    <div className="font-mono text-[0.65rem] text-emerald-500 tracking-[0.25em]
                                  uppercase mb-1.5">
                                        ● Nexus Diagnostic Intake
                                    </div>
                                    <h2 className="font-display font-bold text-2xl text-slate-900">
                                        Let's build your strategy.
                                    </h2>
                                    <Steps current={step} total={3} />
                                </div>
                            )}

                            {/* ── Step Content ── */}
                            {status === 'idle' && (
                                <AnimatePresence mode="wait">
                                    {/* STEP 0 — Pain Point */}
                                    {step === 0 && (
                                        <motion.div key="step0"
                                            variants={slideVariants} initial="enter" animate="center" exit="exit"
                                            transition={{ duration: 0.28, ease: 'easeInOut' }}
                                        >
                                            <p className="font-body text-sm text-slate-500 mb-4">
                                                What is your biggest operational headache right now?
                                            </p>
                                            <div className="flex flex-col gap-3">
                                                {PAIN_POINTS.map(p => (
                                                    <button key={p.id} onClick={() => setPainPoint(p.id)}
                                                        className="flex items-center gap-4 p-4 rounded-xl border text-left
                                       transition-all duration-200 cursor-pointer"
                                                        style={{
                                                            borderColor: painPoint === p.id ? '#10b981' : '#e2e8f0',
                                                            background: painPoint === p.id ? 'rgba(16,185,129,0.06)' : '#fff',
                                                            boxShadow: painPoint === p.id ? '0 0 0 2px rgba(16,185,129,0.20)' : 'none',
                                                        }}>
                                                        <span className="text-2xl">{p.icon}</span>
                                                        <div>
                                                            <div className="font-display font-bold text-slate-900 text-sm">{p.label}</div>
                                                            <div className="font-body text-xs text-slate-400">{p.desc}</div>
                                                        </div>
                                                        {painPoint === p.id && (
                                                            <CheckCircle size={16} className="ml-auto text-emerald-400 shrink-0" />
                                                        )}
                                                    </button>
                                                ))}
                                            </div>
                                            <button onClick={next} disabled={!painPoint}
                                                className="mt-5 w-full py-3 rounded-xl font-display font-bold text-sm
                                   tracking-wider uppercase transition-all duration-200
                                   flex items-center justify-center gap-2"
                                                style={{
                                                    background: painPoint ? '#34d399' : '#e2e8f0',
                                                    color: painPoint ? '#0f172a' : '#94a3b8',
                                                    cursor: painPoint ? 'pointer' : 'not-allowed',
                                                }}>
                                                Continue <ChevronRight size={16} />
                                            </button>
                                        </motion.div>
                                    )}

                                    {/* STEP 1 — Revenue */}
                                    {step === 1 && (
                                        <motion.div key="step1"
                                            variants={slideVariants} initial="enter" animate="center" exit="exit"
                                            transition={{ duration: 0.28, ease: 'easeInOut' }}
                                        >
                                            <p className="font-body text-sm text-slate-500 mb-4">
                                                What is your company's estimated annual revenue?
                                            </p>

                                            {/* Current selection display */}
                                            <div className="text-center mb-5 p-5 bg-slate-50 rounded-xl border border-slate-200">
                                                <div className="font-mono text-xs text-slate-400 tracking-widest uppercase mb-1">
                                                    Selected Band
                                                </div>
                                                <div className="font-display font-bold text-2xl text-emerald-500">
                                                    {REVENUE_BANDS[revenue]}
                                                </div>
                                            </div>

                                            {/* Slider */}
                                            <div className="relative mb-2">
                                                <input type="range" min={0} max={REVENUE_BANDS.length - 1}
                                                    step={1} value={revenue}
                                                    onChange={e => setRevenue(Number(e.target.value))}
                                                    className="w-full h-2 rounded-full appearance-none cursor-pointer"
                                                    style={{
                                                        background: `linear-gradient(90deg, #10b981 ${(revenue / (REVENUE_BANDS.length - 1)) * 100}%, #e2e8f0 ${(revenue / (REVENUE_BANDS.length - 1)) * 100}%)`,
                                                    }}
                                                />
                                            </div>
                                            <div className="flex justify-between font-mono text-[0.6rem] text-slate-300">
                                                <span>Startup</span><span>Enterprise</span>
                                            </div>

                                            {/* Revenue band pills */}
                                            <div className="grid grid-cols-3 gap-2 mt-4">
                                                {REVENUE_BANDS.map((band, i) => (
                                                    <button key={band} onClick={() => setRevenue(i)}
                                                        className="py-1.5 px-2 rounded-lg font-mono text-[0.62rem] border
                                       transition-all duration-150 text-center"
                                                        style={{
                                                            borderColor: revenue === i ? '#10b981' : '#e2e8f0',
                                                            background: revenue === i ? 'rgba(16,185,129,0.08)' : '#fff',
                                                            color: revenue === i ? '#10b981' : '#94a3b8',
                                                        }}>
                                                        {band}
                                                    </button>
                                                ))}
                                            </div>

                                            <div className="flex gap-3 mt-5">
                                                <button onClick={back}
                                                    className="flex-1 py-3 rounded-xl border border-slate-200 font-display
                                     font-bold text-sm text-slate-500 hover:bg-slate-50
                                     transition-all duration-200 flex items-center justify-center gap-2">
                                                    <ChevronLeft size={16} /> Back
                                                </button>
                                                <button onClick={next}
                                                    className="flex-[2] py-3 rounded-xl bg-emerald-400 text-slate-900
                                     font-display font-bold text-sm tracking-wider uppercase
                                     hover:bg-emerald-500 transition-all duration-200
                                     flex items-center justify-center gap-2">
                                                    Continue <ChevronRight size={16} />
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* STEP 2 — Email */}
                                    {step === 2 && (
                                        <motion.div key="step2"
                                            variants={slideVariants} initial="enter" animate="center" exit="exit"
                                            transition={{ duration: 0.28, ease: 'easeInOut' }}
                                        >
                                            <p className="font-body text-sm text-slate-500 mb-4">
                                                Where should we send your Digital Twin Strategy Brief?
                                            </p>

                                            {/* Summary of previous steps */}
                                            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 mb-5
                                      font-mono text-xs text-slate-400 space-y-1.5">
                                                <div className="text-emerald-500 font-semibold mb-2">YOUR PROFILE SO FAR</div>
                                                <div>▸ Focus Area: <span className="text-slate-700">
                                                    {PAIN_POINTS.find(p => p.id === painPoint)?.label}
                                                </span></div>
                                                <div>▸ Revenue Band: <span className="text-slate-700">{REVENUE_BANDS[revenue]}</span></div>
                                            </div>

                                            {/* Email field */}
                                            <div className="flex flex-col gap-1.5">
                                                <label className="font-mono text-xs text-slate-500 tracking-wider uppercase">
                                                    Work Email
                                                </label>
                                                <input
                                                    type="email"
                                                    placeholder="you@company.com"
                                                    value={email}
                                                    onChange={e => { setEmail(e.target.value); setEmailErr('') }}
                                                    className="w-full px-4 py-3 rounded-xl border text-sm font-body
                                     text-slate-900 placeholder-slate-300 outline-none
                                     transition-all duration-200"
                                                    style={{
                                                        borderColor: emailErr ? '#ef4444' : email ? '#10b981' : '#e2e8f0',
                                                        boxShadow: email && !emailErr ? '0 0 0 3px rgba(16,185,129,0.12)' : 'none',
                                                    }}
                                                />
                                                {emailErr && (
                                                    <p className="font-mono text-xs text-red-400">{emailErr}</p>
                                                )}
                                            </div>

                                            <div className="flex gap-3 mt-5">
                                                <button onClick={back}
                                                    className="flex-1 py-3 rounded-xl border border-slate-200 font-display
                                     font-bold text-sm text-slate-500 hover:bg-slate-50
                                     transition-all duration-200 flex items-center justify-center gap-2">
                                                    <ChevronLeft size={16} /> Back
                                                </button>
                                                <button onClick={submit}
                                                    className="flex-[2] py-3 rounded-xl bg-emerald-400 text-slate-900
                                     font-display font-bold text-sm tracking-wider uppercase
                                     hover:bg-emerald-500 transition-all duration-200
                                     flex items-center justify-center gap-2">
                                                    Get My Strategy →
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            )}

                            {/* Processing */}
                            {status === 'processing' && <ProcessingScreen />}

                            {/* Success */}
                            {status === 'done' && <SuccessScreen onClose={handleClose} />}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}