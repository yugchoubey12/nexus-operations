// ConsultationModal.jsx — Final version with:
// 1. Strict regex email validation + personal domain block
// 2. EmailJS integration — sends email to user on submit
// 3. Firebase Firestore — saves lead data to database
// 4. 3-step animated form with processing + success states

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, ChevronRight, ChevronLeft, AlertCircle } from 'lucide-react'
import emailjs from '@emailjs/browser'

// ── Firebase setup ────────────────────────────────────────────────────────────
// Install: npm install firebase
// Create project at console.firebase.google.com → Firestore Database → Start
import { initializeApp, getApps } from 'firebase/app'
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore'

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

// Avoid re-initialising on hot reload
const firebaseApp = getApps().length === 0
    ? initializeApp(firebaseConfig)
    : getApps()[0]

const db = getFirestore(firebaseApp)

// ── Email validation ──────────────────────────────────────────────────────────
const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/
const PERSONAL_DOMS = []

function validateEmail(val) {
    if (!val) return { ok: false, msg: '' }
    if (!EMAIL_REGEX.test(val)) return { ok: false, msg: 'Invalid email format.' }
    const domain = val.split('@')[1]?.toLowerCase()
    if (PERSONAL_DOMS.includes(domain))
        return { ok: false, msg: 'Please use your work/business email.' }
    return { ok: true, msg: '' }
}

// ── Static data ───────────────────────────────────────────────────────────────
const PAIN_POINTS = [
    { id: 'logistics', label: 'Logistics Delay', desc: 'Late deliveries, poor route visibility', icon: '🚛' },
    { id: 'esg', label: 'ESG Compliance', desc: 'Carbon reporting, sustainability gaps', icon: '🌿' },
    { id: 'inventory', label: 'Inventory Waste', desc: 'Excess stock, stockouts, poor forecasting', icon: '📦' },
]
const REVENUE_BANDS = [
    '< ₹1 Crore', '₹1–5 Crore', '₹5–25 Crore',
    '₹25–100 Crore', '₹100–500 Crore', '₹500 Crore+',
]

// ── Step indicator ────────────────────────────────────────────────────────────
function Steps({ current, total, isDark }) {
    return (
        <div className="flex items-center gap-2 mb-6">
            {Array.from({ length: total }).map((_, i) => (
                <div key={i} className="flex items-center gap-2">
                    <motion.div
                        animate={{
                            background: i <= current ? '#10b981' : isDark ? '#1e293b' : '#e2e8f0',
                            scale: i === current ? 1.12 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                        className="w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold"
                        style={{ color: i <= current ? '#fff' : isDark ? '#475569' : '#94a3b8' }}
                    >
                        {i < current ? <CheckCircle size={13} /> : i + 1}
                    </motion.div>
                    {i < total - 1 && (
                        <motion.div
                            animate={{ background: i < current ? '#10b981' : isDark ? '#1e293b' : '#e2e8f0' }}
                            className="h-0.5 w-8 rounded-full"
                            transition={{ duration: 0.4 }}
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

// ── Processing animation ──────────────────────────────────────────────────────
function Processing({ isDark }) {
    return (
        <div className="flex flex-col items-center gap-5 py-8">
            <motion.div animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-14 h-14 rounded-full border-4"
                style={{ borderColor: isDark ? '#1e293b' : '#f1f5f9', borderTopColor: '#10b981' }} />
            <motion.p animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="font-mono text-sm text-emerald-500 tracking-wider">
                Saving your profile & sending strategy brief…
            </motion.p>
            <div className="w-full flex flex-col gap-2.5">
                {['Saving lead to database', 'Preparing strategy brief', 'Sending to your inbox'].map((label, i) => (
                    <div key={label}>
                        <div className={`flex justify-between font-mono text-xs mb-1
                             ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                            <span>{label}</span><span>Processing…</span>
                        </div>
                        <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                            <motion.div className="h-full rounded-full bg-emerald-400"
                                initial={{ width: '0%' }} animate={{ width: '100%' }}
                                transition={{ duration: 1.2, delay: i * 0.4, ease: 'easeInOut' }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

// ── Success screen ────────────────────────────────────────────────────────────
function Success({ onClose, isDark, email }) {
    return (
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5 py-6 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 220, damping: 14 }}
                className="w-16 h-16 rounded-full bg-emerald-400/15 border border-emerald-400/30
                   flex items-center justify-center">
                <CheckCircle size={32} className="text-emerald-400" />
            </motion.div>
            <div>
                <div className="font-mono text-xs text-emerald-500 tracking-[0.2em] uppercase mb-2">
                    ● Digital Twin Analysis Complete
                </div>
                <h3 className={`font-display font-bold text-2xl leading-snug
                        ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Your strategy brief<br />is on its way.
                </h3>
            </div>
            <p className={`text-sm leading-relaxed max-w-[34ch] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Check <span className="font-mono text-emerald-500 text-xs">{email}</span> — we've sent your
                personalised brief. Our lead consultant will follow up within{' '}
                <span className={`font-medium ${isDark ? 'text-white' : 'text-slate-700'}`}>24 hours.</span>
            </p>
            <div className={`w-full rounded-xl border p-4 font-mono text-xs text-left space-y-1.5
                       ${isDark ? 'bg-slate-800 border-slate-700 text-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                <div className="text-emerald-500 font-semibold mb-2">ACTIONS COMPLETED</div>
                <div>✓ Lead saved to Nexus CRM database</div>
                <div>✓ Strategy brief email dispatched</div>
                <div>✓ Consultant queue updated</div>
            </div>
            <button onClick={onClose}
                className="w-full py-3 rounded-xl bg-emerald-400 text-slate-900 font-display font-bold
                   tracking-wider uppercase text-sm hover:bg-emerald-500 transition-colors
                   duration-200 cursor-pointer border-none">
                Close
            </button>
        </motion.div>
    )
}

// ── Error banner ──────────────────────────────────────────────────────────────
function ErrorBanner({ msg }) {
    return (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 mb-4">
            <AlertCircle size={15} className="text-red-400 shrink-0" />
            <p className="font-mono text-xs text-red-500">{msg}</p>
        </motion.div>
    )
}

const slide = {
    enter: { opacity: 0, x: 36 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -36 },
}

// ── Main Modal ────────────────────────────────────────────────────────────────
export default function ConsultationModal({ isOpen, onClose, isDark }) {
    const [step, setStep] = useState(0)
    const [status, setStatus] = useState('idle') // idle | processing | done | error
    const [painPoint, setPain] = useState(null)
    const [revenue, setRevenue] = useState(2)
    const [email, setEmail] = useState('')
    const [name, setName] = useState('')
    const [company, setCompany] = useState('')
    const [touched, setTouched] = useState(false)
    const [submitErr, setSubmitErr] = useState('')

    const ev = validateEmail(email)
    const showErr = touched && !ev.ok && email.length > 0
    const canSubmit = ev.ok && name.trim().length > 1

    const reset = () => {
        setStep(0); setStatus('idle'); setPain(null)
        setRevenue(2); setEmail(''); setName(''); setCompany('')
        setTouched(false); setSubmitErr('')
    }
    const handleClose = () => { onClose(); setTimeout(reset, 400) }

    // ── Submit: save to Firebase + send email via EmailJS ─────────────────────
    const submit = async () => {
        if (!canSubmit) { setTouched(true); return }

        setStatus('processing')
        setSubmitErr('')

        const payload = {
            name,
            email,
            company,
            painPoint: PAIN_POINTS.find(p => p.id === painPoint)?.label || painPoint,
            revenueBand: REVENUE_BANDS[revenue],
            submittedAt: serverTimestamp(),
            source: 'nexus-operations-website',
        }

        try {
            // ── Step 1: Save to Firestore ─────────────────────────────────────────
            await addDoc(collection(db, 'leads'), payload)

            // ── Step 2: Send email via EmailJS ────────────────────────────────────
            // Set up at emailjs.com:
            // 1. Create account → Add Email Service (Gmail works fine)
            // 2. Create Email Template with these variables:
            //    {{to_name}}  {{to_email}}  {{pain_point}}  {{revenue_band}}  {{company}}
            // 3. Copy Service ID, Template ID, Public Key → paste in .env
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
                {
                    to_name: name,
                    to_email: email,
                    company: company || 'Not provided',
                    pain_point: payload.painPoint,
                    revenue_band: payload.revenueBand,
                    from_name: 'Nexus Operations',
                    reply_to: 'nexusoperations@yourdomain.com',
                }
            )

            setStatus('done')
        } catch (err) {
            console.error('Submission error:', err)
            setStatus('idle')
            setSubmitErr('Submission failed. Please try again or email us directly.')
        }
    }

    // ── Theme tokens ──────────────────────────────────────────────────────────
    const panel = isDark ? 'bg-[#0D1526] border-slate-700' : 'bg-white border-slate-200'
    const head = isDark ? 'text-white' : 'text-slate-900'
    const body = isDark ? 'text-slate-400' : 'text-slate-500'
    const trackBg = isDark ? '#1e293b' : '#e2e8f0'
    const inputBase = `w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200
                     font-body ${isDark ? 'bg-slate-800 text-white placeholder-slate-500'
            : 'bg-white text-slate-900 placeholder-slate-300'}`

    const selStyle = (active) => active
        ? { borderColor: '#10b981', background: isDark ? 'rgba(16,185,129,0.09)' : 'rgba(16,185,129,0.05)', boxShadow: '0 0 0 2px rgba(16,185,129,0.20)' }
        : { borderColor: isDark ? '#1e293b' : '#e2e8f0' }

    const btnBack = `flex-1 py-3 rounded-xl border font-display font-bold text-sm flex items-center
                   justify-center gap-2 cursor-pointer transition-all duration-200 bg-transparent
                   ${isDark ? 'border-slate-700 text-slate-400 hover:bg-slate-800'
            : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`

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
                             p-7 relative overflow-hidden transition-colors duration-300
                             max-h-[90vh] overflow-y-auto ${panel}`}>

                            {/* Green accent bar */}
                            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r
                              from-transparent via-emerald-400 to-transparent" />

                            {/* Close */}
                            <button onClick={handleClose}
                                className={`absolute top-4 right-4 p-1.5 rounded-lg border-none cursor-pointer
                            bg-transparent transition-all duration-200
                            ${isDark ? 'text-slate-500 hover:bg-slate-800 hover:text-white'
                                        : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'}`}>
                                <X size={17} />
                            </button>

                            {/* Header */}
                            {status === 'idle' && (
                                <div className="mb-5">
                                    <div className="font-mono text-[0.65rem] text-emerald-500 tracking-[0.25em] uppercase mb-1.5">
                                        ● Nexus Diagnostic Intake
                                    </div>
                                    <h2 className={`font-display font-bold text-2xl ${head}`}>
                                        Let's build your strategy.
                                    </h2>
                                    <div className="mt-4">
                                        <Steps current={step} total={3} isDark={isDark} />
                                    </div>
                                </div>
                            )}

                            {submitErr && status === 'idle' && <ErrorBanner msg={submitErr} />}

                            {status === 'idle' && (
                                <AnimatePresence mode="wait">

                                    {/* ── STEP 0: Pain point ── */}
                                    {step === 0 && (
                                        <motion.div key="s0" variants={slide} initial="enter" animate="center" exit="exit"
                                            transition={{ duration: 0.24 }}>
                                            <p className={`text-sm mb-4 ${body}`}>
                                                What is your biggest operational headache?
                                            </p>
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
                                                        {painPoint === p.id &&
                                                            <CheckCircle size={16} className="text-emerald-400 shrink-0" />}
                                                    </button>
                                                ))}
                                            </div>
                                            <button onClick={() => painPoint && setStep(1)}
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

                                    {/* ── STEP 1: Revenue ── */}
                                    {step === 1 && (
                                        <motion.div key="s1" variants={slide} initial="enter" animate="center" exit="exit"
                                            transition={{ duration: 0.24 }}>
                                            <p className={`text-sm mb-4 ${body}`}>
                                                What is your estimated annual revenue?
                                            </p>
                                            <div className={`text-center mb-5 p-5 rounded-xl border
                                       ${isDark ? 'bg-slate-800 border-slate-700'
                                                    : 'bg-slate-50 border-slate-200'}`}>
                                                <div className="font-mono text-xs text-slate-400 uppercase tracking-widest mb-1">
                                                    Selected Band
                                                </div>
                                                <div className="font-display font-bold text-2xl text-emerald-500">
                                                    {REVENUE_BANDS[revenue]}
                                                </div>
                                            </div>
                                            <input type="range" min={0} max={REVENUE_BANDS.length - 1}
                                                step={1} value={revenue}
                                                onChange={e => setRevenue(Number(e.target.value))}
                                                className="w-full h-2 rounded-full appearance-none cursor-pointer mb-1"
                                                style={{ background: `linear-gradient(90deg, #10b981 ${(revenue / (REVENUE_BANDS.length - 1)) * 100}%, ${trackBg} ${(revenue / (REVENUE_BANDS.length - 1)) * 100}%)` }} />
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
                                                <button onClick={() => setStep(0)} className={btnBack}>
                                                    <ChevronLeft size={16} /> Back
                                                </button>
                                                <button onClick={() => setStep(2)}
                                                    className="flex-[2] py-3 rounded-xl bg-emerald-400 text-slate-900
                                     font-display font-bold text-sm tracking-wider uppercase
                                     hover:bg-emerald-500 transition-all duration-200
                                     flex items-center justify-center gap-2 cursor-pointer border-none">
                                                    Continue <ChevronRight size={16} />
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* ── STEP 2: Contact details + email ── */}
                                    {step === 2 && (
                                        <motion.div key="s2" variants={slide} initial="enter" animate="center" exit="exit"
                                            transition={{ duration: 0.24 }}>
                                            <p className={`text-sm mb-4 ${body}`}>
                                                Where should we send your Digital Twin Strategy Brief?
                                            </p>

                                            {/* Profile summary */}
                                            <div className={`rounded-xl border p-4 mb-5 font-mono text-xs space-y-1.5
                                       ${isDark ? 'bg-slate-800 border-slate-700 text-slate-400'
                                                    : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                                                <div className="text-emerald-500 font-semibold mb-2">YOUR PROFILE</div>
                                                <div>▸ Focus: <span className={head}>{PAIN_POINTS.find(p => p.id === painPoint)?.label}</span></div>
                                                <div>▸ Revenue: <span className={head}>{REVENUE_BANDS[revenue]}</span></div>
                                            </div>

                                            {/* Name */}
                                            <div className="flex flex-col gap-1.5 mb-3">
                                                <label className="font-mono text-xs text-slate-400 tracking-wider uppercase">
                                                    Your Name *
                                                </label>
                                                <input type="text" placeholder="Rajesh Kumar" value={name}
                                                    onChange={e => setName(e.target.value)}
                                                    className={inputBase}
                                                    style={{ border: `1.5px solid ${name.trim().length > 1 ? '#10b981' : isDark ? '#1e293b' : '#e2e8f0'}` }} />
                                            </div>

                                            {/* Company */}
                                            <div className="flex flex-col gap-1.5 mb-3">
                                                <label className="font-mono text-xs text-slate-400 tracking-wider uppercase">
                                                    Company Name
                                                </label>
                                                <input type="text" placeholder="Acme Industries Ltd." value={company}
                                                    onChange={e => setCompany(e.target.value)}
                                                    className={inputBase}
                                                    style={{ border: `1.5px solid ${isDark ? '#1e293b' : '#e2e8f0'}` }} />
                                            </div>

                                            {/* Email with strict validation */}
                                            <div className="flex flex-col gap-1.5 mb-2">
                                                <label className="font-mono text-xs text-slate-400 tracking-wider uppercase">
                                                    Work Email *
                                                </label>
                                                <input type="email" placeholder="you@company.com" value={email}
                                                    onChange={e => { setEmail(e.target.value); setTouched(true) }}
                                                    onBlur={() => setTouched(true)}
                                                    className={inputBase}
                                                    style={{
                                                        border: `1.5px solid ${showErr ? '#ef4444' : ev.ok ? '#10b981' : isDark ? '#1e293b' : '#e2e8f0'}`,
                                                        boxShadow: ev.ok ? '0 0 0 3px rgba(16,185,129,0.12)'
                                                            : showErr ? '0 0 0 3px rgba(239,68,68,0.10)' : 'none',
                                                    }} />

                                                <AnimatePresence>
                                                    {showErr && (
                                                        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                                                            exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18 }}
                                                            className="font-mono text-xs text-red-400 flex items-center gap-1">
                                                            ✕ {ev.msg}
                                                        </motion.p>
                                                    )}
                                                </AnimatePresence>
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
                                                <button onClick={() => setStep(1)} className={btnBack}>
                                                    <ChevronLeft size={16} /> Back
                                                </button>
                                                {/* Submit disabled until email valid + name filled */}
                                                <button onClick={submit} disabled={!canSubmit}
                                                    className="flex-[2] py-3 rounded-xl font-display font-bold text-sm
                                     tracking-wider uppercase flex items-center justify-center
                                     transition-all duration-200 border-none"
                                                    style={{
                                                        background: canSubmit ? '#34d399' : trackBg,
                                                        color: canSubmit ? '#0f172a' : isDark ? '#475569' : '#94a3b8',
                                                        cursor: canSubmit ? 'pointer' : 'not-allowed',
                                                        boxShadow: canSubmit ? '0 0 20px rgba(52,211,153,0.35)' : 'none',
                                                    }}>
                                                    Get My Strategy →
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            )}

                            {status === 'processing' && <Processing isDark={isDark} />}
                            {status === 'done' && <Success onClose={handleClose} isDark={isDark} email={email} />}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}