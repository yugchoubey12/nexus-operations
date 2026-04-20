// ESGSimulator.jsx — V3 Fully functional with real-time odometer counter
// Scroll reveal on section entry, animated result cards, live carbon savings

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Leaf, Zap, Recycle, TrendingDown, Award, Info } from 'lucide-react'

// ── Slider config ─────────────────────────────────────────────────────────────
const SLIDERS = [
    {
        id: 'transport', label: 'Transport Optimization',
        sub: 'Monthly vehicle km driven',
        icon: TrendingDown, color: '#10b981',
        min: 1000, max: 50000, def: 20000, step: 500, unit: 'km/mo',
        savings: v => Math.round(v * 0.08 * 12),
        co2: v => Math.round(v * 0.021 * 12) / 1000,
    },
    {
        id: 'inventory', label: 'Inventory Reduction',
        sub: '% excess stock eliminated',
        icon: Recycle, color: '#38bdf8',
        min: 0, max: 40, def: 15, step: 1, unit: '%',
        savings: v => Math.round(v * 25000),
        co2: v => Math.round(v * 0.8) / 10,
    },
    {
        id: 'energy', label: 'Energy Efficiency',
        sub: 'Daily kWh consumption',
        icon: Zap, color: '#10b981',
        min: 100, max: 5000, def: 1500, step: 50, unit: 'kWh/day',
        savings: v => Math.round(v * 365 * 7.5),
        co2: v => Math.round(v * 365 * 0.00082 * 10) / 10,
    },
]

// ── Odometer-style animated number ───────────────────────────────────────────
// Uses requestAnimationFrame with ease-out easing for a smooth count-up
function OdometerNumber({ value, prefix = '', suffix = '', decimals = 0 }) {
    const ref = useRef(null)
    const prev = useRef(value)

    useEffect(() => {
        const from = prev.current
        const to = value
        prev.current = to

        if (from === to) return

        const DURATION = 650
        const start = performance.now()
        const easeOut = t => 1 - Math.pow(1 - t, 3)

        const tick = (now) => {
            const progress = Math.min((now - start) / DURATION, 1)
            const current = from + (to - from) * easeOut(progress)
            const formatted = decimals > 0
                ? current.toFixed(decimals)
                : Math.round(current).toLocaleString('en-IN')

            if (ref.current) ref.current.textContent = `${prefix}${formatted}${suffix}`
            if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
    }, [value])

    const initial = decimals > 0
        ? value.toFixed(decimals)
        : Math.round(value).toLocaleString('en-IN')

    return (
        <span ref={ref} className="tabular-nums">
            {prefix}{initial}{suffix}
        </span>
    )
}

// ── Single slider card ────────────────────────────────────────────────────────
function SliderCard({ cfg, value, onChange }) {
    const Icon = cfg.icon
    const pct = ((value - cfg.min) / (cfg.max - cfg.min)) * 100

    return (
        <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm
                    hover:border-slate-300 hover:shadow-md transition-all duration-300">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{ background: `${cfg.color}12`, border: `1px solid ${cfg.color}20`, color: cfg.color }}>
                        <Icon size={16} />
                    </div>
                    <div>
                        <div className="font-display font-bold text-sm text-slate-800">{cfg.label}</div>
                        <div className="font-mono text-[0.65rem] text-slate-400">{cfg.sub}</div>
                    </div>
                </div>
                <span className="font-mono text-sm font-semibold px-2.5 py-1 rounded-lg"
                    style={{ color: cfg.color, background: `${cfg.color}10` }}>
                    {value.toLocaleString('en-IN')} {cfg.unit}
                </span>
            </div>

            {/* Slider track */}
            <div className="relative h-2 rounded-full bg-slate-100 mb-2 cursor-pointer">
                {/* Filled portion */}
                <div className="absolute top-0 left-0 h-full rounded-full pointer-events-none transition-[width] duration-75"
                    style={{
                        width: `${pct}%`,
                        background: `linear-gradient(90deg, ${cfg.color}80, ${cfg.color})`,
                    }} />

                {/* Native input (invisible but interactive) */}
                <input type="range" min={cfg.min} max={cfg.max} step={cfg.step} value={value}
                    onChange={e => onChange(Number(e.target.value))}
                    className="absolute inset-0 w-full opacity-0 cursor-pointer h-full z-10" />

                {/* Custom thumb */}
                <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2
                        bg-white pointer-events-none shadow-sm transition-[left] duration-75"
                    style={{ left: `calc(${pct}% - 8px)`, borderColor: cfg.color }} />
            </div>

            {/* Min/max */}
            <div className="flex justify-between font-mono text-[0.62rem] text-slate-300">
                <span>{cfg.min.toLocaleString('en-IN')}</span>
                <span>{cfg.max.toLocaleString('en-IN')}</span>
            </div>
        </div>
    )
}

// ── Result card ───────────────────────────────────────────────────────────────
function ResultCard({ label, color, children, className = '' }) {
    return (
        <div className={`p-5 bg-white rounded-2xl border shadow-sm transition-all duration-300
                     hover:shadow-md ${className}`}
            style={{ borderColor: `${color}30` }}>
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase mb-2"
                style={{ color: `${color}90` }}>
                {label}
            </div>
            {children}
        </div>
    )
}

// ── Scroll reveal wrapper ─────────────────────────────────────────────────────
const reveal = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

// ── ESG Simulator ─────────────────────────────────────────────────────────────
export default function ESGSimulator() {
    const [vals, setVals] = useState(
        Object.fromEntries(SLIDERS.map(s => [s.id, s.def]))
    )
    const set = (id, v) => setVals(p => ({ ...p, [id]: v }))

    // Live calculations
    const totalSavings = SLIDERS.reduce((a, s) => a + s.savings(vals[s.id]), 0)
    const totalCO2 = SLIDERS.reduce((a, s) => a + s.co2(vals[s.id]), 0)
    const esgScore = Math.min(100, Math.round(35 + (totalSavings / 600000) * 35 + totalCO2 * 0.4))
    const scoreColor = esgScore >= 70 ? '#10b981' : esgScore >= 45 ? '#f59e0b' : '#ef4444'

    return (
        <section id="esg" className="py-24 px-6 bg-white relative">
            {/* Top accent */}
            <div className="absolute top-0 inset-x-0 h-px"
                style={{ background: 'linear-gradient(90deg,transparent,rgba(16,185,129,0.3),transparent)' }} />

            <div className="max-w-5xl mx-auto">

                {/* Section header — scroll reveal */}
                <motion.div
                    initial="hidden" whileInView="show" viewport={{ once: true }}
                    variants={reveal} className="mb-12"
                >
                    <p className="font-mono text-[0.68rem] text-emerald-500 tracking-[0.3em] uppercase mb-3
                        flex items-center gap-2">
                        <Leaf size={11} /> ESG Performance Calculator
                    </p>
                    <h2 className="font-display font-bold text-slate-900 leading-tight"
                        style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
                        Simulate Your<br />
                        <span className="text-transparent bg-clip-text"
                            style={{ backgroundImage: 'linear-gradient(90deg,#10b981,#38bdf8)' }}>
                            Sustainability Gains
                        </span>
                    </h2>
                    <p className="mt-4 text-slate-400 max-w-md flex items-start gap-2 text-sm">
                        <Info size={14} className="mt-0.5 shrink-0 text-slate-300" />
                        Adjust the sliders to model your operational inputs. All figures are
                        indicative estimates based on Indian industry benchmarks.
                    </p>
                </motion.div>

                {/* Two-column layout */}
                <div className="grid lg:grid-cols-[1fr_300px] gap-6">

                    {/* Left — sliders with stagger reveal */}
                    <motion.div
                        initial="hidden" whileInView="show" viewport={{ once: true }}
                        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
                        className="flex flex-col gap-4"
                    >
                        {SLIDERS.map(cfg => (
                            <motion.div key={cfg.id} variants={reveal}>
                                <SliderCard cfg={cfg} value={vals[cfg.id]}
                                    onChange={v => set(cfg.id, v)} />
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Right — results with scroll reveal */}
                    <motion.div
                        initial="hidden" whileInView="show" viewport={{ once: true }}
                        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
                        className="flex flex-col gap-4"
                    >
                        {/* Annual Savings — odometer */}
                        <motion.div variants={reveal}>
                            <ResultCard label="Est. Annual Savings" color="#10b981">
                                <div className="font-mono font-bold text-3xl text-emerald-500">
                                    ₹ <OdometerNumber value={totalSavings} />
                                </div>
                                <p className="font-mono text-[0.62rem] text-slate-300 mt-1">
                                    Industry benchmark · not a guarantee
                                </p>
                            </ResultCard>
                        </motion.div>

                        {/* CO2 — odometer */}
                        <motion.div variants={reveal}>
                            <ResultCard label="CO₂ Reduction" color="#38bdf8">
                                <div className="font-mono font-bold text-3xl text-sky-500">
                                    <OdometerNumber value={totalCO2} decimals={1} suffix=" t/yr" />
                                </div>
                                <p className="font-mono text-[0.62rem] text-slate-300 mt-1">
                                    Tonnes CO₂ equivalent per year
                                </p>
                            </ResultCard>
                        </motion.div>

                        {/* ESG Score */}
                        <motion.div variants={reveal}>
                            <ResultCard label="Projected ESG Score" color={scoreColor}>
                                <div className="flex items-end gap-2">
                                    <span className="font-mono font-bold text-3xl" style={{ color: scoreColor }}>
                                        <OdometerNumber value={esgScore} suffix="/100" />
                                    </span>
                                    <Award size={20} style={{ color: scoreColor }} className="mb-1" />
                                </div>

                                {/* Animated progress bar */}
                                <div className="h-2 rounded-full bg-slate-100 overflow-hidden mt-3">
                                    <motion.div
                                        className="h-full rounded-full"
                                        style={{ background: scoreColor }}
                                        animate={{ width: `${esgScore}%` }}
                                        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                                    />
                                </div>

                                <p className="font-mono text-[0.65rem] mt-2" style={{ color: `${scoreColor}` }}>
                                    {esgScore >= 70 ? '● High Performance — Top Quartile'
                                        : esgScore >= 45 ? '● Moderate — Improvement Potential'
                                            : '● Needs Improvement — Act Now'}
                                </p>
                            </ResultCard>
                        </motion.div>

                        {/* CTA */}
                        <motion.div variants={reveal}>
                            <a href="#contact"
                                className="block w-full py-3.5 text-center rounded-xl
                            bg-slate-900 text-white font-display font-bold
                            text-sm tracking-wider uppercase
                            hover:bg-emerald-500 hover:text-slate-900
                            transition-all duration-300">
                                Get Full ESG Audit →
                            </a>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}