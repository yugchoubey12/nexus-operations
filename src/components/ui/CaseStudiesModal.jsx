// CaseStudiesModal.jsx — Three real-world success stories
// Clean card layout with challenge → outcome structure

import { motion, AnimatePresence } from 'framer-motion'
import { X, TrendingDown, Leaf, Package, ArrowRight, CheckCircle } from 'lucide-react'

// ── Case study data ───────────────────────────────────────────────────────────
const CASE_STUDIES = [
    {
        id: 'automotive',
        icon: Package,
        tag: 'Manufacturing',
        color: '#10b981',
        client: 'Leading Automotive OEM',
        location: 'Pune, Maharashtra',
        title: '22% Waste Reduction Across Assembly Line',
        challenge:
            'A Tier-1 automotive manufacturer was losing ₹4.2 Crore annually due to excess raw material inventory, unplanned downtime, and a supplier network with zero real-time visibility. Procurement decisions relied on week-old Excel reports.',
        outcome: 'After a 90-day Six Sigma engagement, Nexus Operations redesigned their supplier scorecard system and implemented demand-driven replenishment. Result: 22% waste reduction, ₹3.8Cr annual savings, and a live vendor dashboard tracking 47 suppliers.',
        metrics: ['22% waste reduction', '₹3.8Cr saved/yr', '47 vendors tracked', '90-day engagement'],
    },
    {
        id: 'retail',
        icon: Leaf,
        tag: 'ESG & Retail',
        color: '#38bdf8',
        client: 'Pan-India Retail Chain',
        location: 'Mumbai, Maharashtra',
        title: 'Real-Time ESG Tracking Across 200+ Stores',
        challenge:
            'A national retail brand with 200+ stores had no consolidated view of carbon emissions, energy usage, or waste disposal across locations. ESG reports were prepared manually once a quarter, making it impossible to respond to investor or regulatory queries.',
        outcome: 'Nexus deployed an ESG data pipeline connecting store-level energy meters and logistics providers into a single dashboard. Quarterly reporting time dropped from 3 weeks to 4 hours. The client achieved a 18% reduction in Scope 2 emissions within the first year.',
        metrics: ['18% Scope 2 reduction', 'Report time: 3 weeks → 4 hours', '200+ locations', 'Investor-ready dashboard'],
    },
    {
        id: 'pharma',
        icon: TrendingDown,
        tag: 'Pharma Logistics',
        color: '#a78bfa',
        client: 'Mid-Sized Pharma Distributor',
        location: 'Hyderabad, Telangana',
        title: '31% Logistics Cost Reduction via Route Intelligence',
        challenge:
            'A pharmaceutical distribution company was managing cold-chain delivery across 12 states using a fragmented fleet of 3PL providers. Stockouts at hospital clients were causing contract penalties. No single view of fleet location, temperature compliance, or delivery SLAs existed.',
        outcome: 'Nexus implemented a route optimisation framework and vendor consolidation strategy, reducing active 3PL partners from 11 to 4 with tighter SLA contracts. Logistics costs fell 31%, cold-chain compliance hit 99.2%, and stockout incidents dropped to zero in Q3.',
        metrics: ['31% logistics cost reduction', '99.2% cold-chain compliance', 'Zero stockouts in Q3', '11 → 4 vendor consolidation'],
    },
]

// ── Single case study card ────────────────────────────────────────────────────
function CaseCard({ study, dark, index }) {
    const Icon = study.icon
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`rounded-2xl border p-6 transition-all duration-200
                  ${dark ? 'bg-slate-800/60 border-slate-700/60 hover:border-slate-600'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'}`}
        >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: `${study.color}15`, border: `1px solid ${study.color}25`, color: study.color }}>
                        <Icon size={19} />
                    </div>
                    <div>
                        <span className="font-mono text-[0.62rem] tracking-[0.18em] uppercase px-2 py-0.5
                             rounded-md border"
                            style={{ color: study.color, borderColor: `${study.color}30`, background: `${study.color}08` }}>
                            {study.tag}
                        </span>
                        <div className={`font-mono text-xs mt-1 ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
                            {study.client} · {study.location}
                        </div>
                    </div>
                </div>
            </div>

            {/* Title */}
            <h3 className={`font-display font-bold text-lg leading-snug mb-3
                      ${dark ? 'text-white' : 'text-slate-900'}`}>
                {study.title}
            </h3>

            {/* Challenge */}
            <div className="mb-3">
                <div className="font-mono text-[0.62rem] tracking-widest uppercase text-slate-400 mb-1.5">
                    The Challenge
                </div>
                <p className={`text-sm leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-500'}`}>
                    {study.challenge}
                </p>
            </div>

            {/* Outcome */}
            <div className="mb-4">
                <div className="font-mono text-[0.62rem] tracking-widest uppercase mb-1.5"
                    style={{ color: study.color }}>
                    The Outcome
                </div>
                <p className={`text-sm leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-500'}`}>
                    {study.outcome}
                </p>
            </div>

            {/* Metric pills */}
            <div className="flex flex-wrap gap-2">
                {study.metrics.map(m => (
                    <span key={m}
                        className="inline-flex items-center gap-1 font-mono text-[0.62rem] px-2.5 py-1
                           rounded-full border"
                        style={{ color: study.color, background: `${study.color}08`, borderColor: `${study.color}22` }}>
                        <CheckCircle size={10} />
                        {m}
                    </span>
                ))}
            </div>
        </motion.div>
    )
}

// ── Modal ─────────────────────────────────────────────────────────────────────
export default function CaseStudiesModal({ isOpen, onClose, isDark: dark }) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50"
                    />

                    {/* Scrollable panel */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 24 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 24 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
                    >
                        <div className={`pointer-events-auto w-full max-w-2xl max-h-[88vh] rounded-2xl
                             border shadow-2xl flex flex-col overflow-hidden
                             ${dark ? 'bg-[#0D1526] border-slate-700'
                                : 'bg-slate-50 border-slate-200'}`}>

                            {/* Sticky header */}
                            <div className={`flex items-center justify-between px-7 py-5 border-b shrink-0
                               ${dark ? 'border-slate-700/60' : 'border-slate-200'}`}>
                                <div>
                                    <div className="font-mono text-[0.65rem] text-emerald-500 tracking-[0.25em]
                                  uppercase mb-1">
                                        ● Client Success Stories
                                    </div>
                                    <h2 className={`font-display font-bold text-2xl
                                  ${dark ? 'text-white' : 'text-slate-900'}`}>
                                        Proven Results
                                    </h2>
                                </div>
                                <button onClick={onClose}
                                    className={`p-2 rounded-xl border transition-all duration-200 cursor-pointer
                                    ${dark ? 'border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white'
                                            : 'border-slate-200 text-slate-400 hover:bg-white hover:text-slate-900'}`}>
                                    <X size={18} />
                                </button>
                            </div>

                            {/* Scrollable cards */}
                            <div className="overflow-y-auto flex-1 px-7 py-6 flex flex-col gap-5">
                                {CASE_STUDIES.map((study, i) => (
                                    <CaseCard key={study.id} study={study} dark={dark} index={i} />
                                ))}

                                {/* Bottom CTA */}
                                <div className={`rounded-2xl border p-6 text-center
                                 ${dark ? 'border-slate-700/40 bg-slate-800/30'
                                        : 'border-slate-200 bg-white'}`}>
                                    <p className={`text-sm mb-4 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                                        Ready to become our next success story?
                                    </p>
                                    <button onClick={onClose}
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl
                                     bg-emerald-400 text-slate-900 font-display font-bold
                                     text-sm tracking-wider uppercase hover:bg-emerald-500
                                     transition-colors duration-200 border-none cursor-pointer">
                                        Start Your Diagnostic <ArrowRight size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}