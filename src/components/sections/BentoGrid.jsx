// BentoGrid.jsx — V3 Apple-style Bento with glass cards + hover border reveal
// Each card: white/60 glass, slate border default, emerald border on hover

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Package, TrendingUp, Truck, Leaf,
    BarChart2, ShieldCheck, Settings, Layers,
    ArrowUpRight
} from 'lucide-react'

// ─── Service data ─────────────────────────────────────────────────────────────
const SERVICES = [
    {
        id: 'supply', icon: Package,
        title: 'Supply Chain Management',
        desc: 'End-to-end visibility across procurement, production, and delivery. Real-time tracking eliminates blind spots across your entire supplier network.',
        accent: '#10b981', size: 'large',
        metric: '35% lead time reduction', tag: 'Core Service',
    },
    {
        id: 'sixsigma', icon: Settings,
        title: 'Six Sigma & Process Excellence',
        desc: 'DMAIC-driven waste elimination and measurable quality uplift for complex manufacturing operations.',
        accent: '#38bdf8', size: 'small',
        metric: '99.6% defect-free rate', tag: 'Quality',
    },
    {
        id: 'vendor', icon: ShieldCheck,
        title: 'Vendor Development',
        desc: 'Structured supplier evaluation, qualification frameworks, and long-term partnership management.',
        accent: '#38bdf8', size: 'small',
        metric: '50+ vendors onboarded', tag: 'Procurement',
    },
    {
        id: 'esg', icon: Leaf,
        title: 'ESG & Sustainability',
        desc: 'Carbon auditing, automated ESG reporting, and green logistics routing to meet global governance standards.',
        accent: '#10b981', size: 'medium',
        metric: '22% emissions saved', tag: 'Sustainability',
    },
    {
        id: 'logistics', icon: Truck,
        title: 'Logistics & Distribution',
        desc: 'Route optimisation, last-mile intelligence, and warehouse automation consulting for lean operations.',
        accent: '#38bdf8', size: 'medium',
        metric: '₹1.2Cr avg. savings/yr', tag: 'Operations',
    },
    {
        id: 'procure', icon: TrendingUp,
        title: 'Procurement Strategy',
        desc: 'Strategic sourcing, category management, and total cost of ownership modelling at scale.',
        accent: '#10b981', size: 'small',
        metric: '18% spend reduction', tag: 'Strategy',
    },
    {
        id: 'inventory', icon: Layers,
        title: 'Inventory Management',
        desc: 'Demand forecasting, ABC-XYZ analysis, and safety stock optimisation to eliminate dead stock.',
        accent: '#38bdf8', size: 'small',
        metric: '40% stockout reduction', tag: 'Inventory',
    },
    {
        id: 'analytics', icon: BarChart2,
        title: 'Data-Driven Diagnostics',
        desc: 'Custom KPI dashboards, root-cause analysis frameworks, and predictive operations modelling.',
        accent: '#10b981', size: 'large',
        metric: 'Real-time intelligence', tag: 'Analytics',
    },
]

// Grid span classes by size
const SPAN = {
    large: 'lg:col-span-2',
    medium: 'lg:row-span-2',
    small: '',
}

// ─── Individual Card ──────────────────────────────────────────────────────────
function BentoCard({ s, index }) {
    const [hovered, setHovered] = useState(false)
    const Icon = s.icon

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.055, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={`
        ${SPAN[s.size]}
        relative overflow-hidden rounded-2xl p-6
        flex flex-col gap-3 cursor-pointer
        transition-all duration-300
        ${hovered ? '-translate-y-1.5' : ''}
      `}
            style={{
                // Glass effect: white at 65% opacity + blur
                background: hovered ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.65)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: hovered ? `1px solid ${s.accent}50` : '1px solid rgba(226,232,240,0.8)',
                boxShadow: hovered
                    ? `0 20px 60px rgba(0,0,0,0.10), 0 0 0 1px ${s.accent}20`
                    : '0 2px 12px rgba(0,0,0,0.05)',
            }}
        >
            {/* Top border beam that slides in on hover */}
            <div
                className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl transition-all duration-500"
                style={{
                    background: hovered
                        ? `linear-gradient(90deg, transparent, ${s.accent}, transparent)`
                        : 'transparent',
                    opacity: hovered ? 1 : 0,
                }}
            />

            {/* Glow orb behind icon */}
            <div
                className="absolute -top-8 -right-8 w-32 h-32 rounded-full pointer-events-none
                   transition-opacity duration-500"
                style={{
                    background: `radial-gradient(circle, ${s.accent}18 0%, transparent 70%)`,
                    opacity: hovered ? 1 : 0,
                }}
            />

            {/* Tag */}
            <div className="flex items-center justify-between">
                <span className="font-mono text-[0.62rem] tracking-[0.2em] uppercase px-2 py-0.5
                         rounded-md border"
                    style={{
                        color: s.accent,
                        borderColor: `${s.accent}30`,
                        background: `${s.accent}08`,
                    }}>
                    {s.tag}
                </span>
                {/* Arrow icon — slides in on hover */}
                <ArrowUpRight
                    size={15}
                    className="transition-all duration-200"
                    style={{
                        color: s.accent,
                        opacity: hovered ? 1 : 0,
                        transform: hovered ? 'translate(0,0)' : 'translate(-4px, 4px)',
                    }}
                />
            </div>

            {/* Icon */}
            <div
                className="w-11 h-11 rounded-xl flex items-center justify-center
                   transition-all duration-300"
                style={{
                    background: hovered ? `${s.accent}18` : `${s.accent}0D`,
                    border: `1px solid ${s.accent}${hovered ? '35' : '18'}`,
                    color: s.accent,
                    boxShadow: hovered ? `0 0 16px ${s.accent}25` : 'none',
                }}
            >
                <Icon size={20} />
            </div>

            {/* Title */}
            <h3 className="font-display font-bold text-[1.05rem] text-slate-900 leading-snug">
                {s.title}
            </h3>

            {/* Description */}
            <p className="text-[0.83rem] text-slate-400 leading-relaxed flex-1 font-body">
                {s.desc}
            </p>

            {/* Metric pill */}
            <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full w-fit
                   font-mono text-[0.68rem] font-semibold mt-auto transition-all duration-300"
                style={{
                    color: s.accent,
                    background: `${s.accent}${hovered ? '15' : '09'}`,
                    border: `1px solid ${s.accent}${hovered ? '30' : '18'}`,
                }}
            >
                <span className="w-1 h-1 rounded-full animate-pulse" style={{ background: s.accent }} />
                {s.metric}
            </div>
        </motion.div>
    )
}

// ─── Section ──────────────────────────────────────────────────────────────────
export default function BentoGrid() {
    return (
        <section id="services" className="py-24 px-6 relative"
            style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)' }}>

            {/* Top divider */}
            <div className="absolute top-0 inset-x-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(226,232,240,0.8), transparent)' }} />

            <div className="max-w-6xl mx-auto">

                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
                >
                    <div>
                        {/* Mono eyebrow */}
                        <p className="font-mono text-[0.68rem] text-emerald-500 tracking-[0.3em] uppercase mb-3
                          flex items-center gap-2">
                            <span className="w-4 h-px bg-emerald-400 inline-block" />
                            Industry Solutions
                            <span className="w-4 h-px bg-emerald-400 inline-block" />
                        </p>
                        <h2 className="font-display font-bold leading-none text-slate-900"
                            style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
                            Precision Consulting
                            <br />
                            <span className="text-transparent bg-clip-text"
                                style={{ backgroundImage: 'linear-gradient(90deg, #10b981, #38bdf8)' }}>
                                Across Every Node
                            </span>
                        </h2>
                    </div>

                    {/* Stat summary */}
                    <div className="flex gap-6 shrink-0">
                        {[
                            { value: '8', label: 'Service Areas' },
                            { value: '200+', label: 'Clients Served' },
                            { value: '₹50Cr+', label: 'Cost Saved' },
                        ].map(({ value, label }) => (
                            <div key={label} className="text-center">
                                <div className="font-mono font-bold text-2xl text-slate-900">{value}</div>
                                <div className="font-body text-xs text-slate-400 mt-0.5">{label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[210px]">
                    {SERVICES.map((s, i) => (
                        <BentoCard key={s.id} s={s} index={i} />
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-12 text-center"
                >
                    <a href="#contact"
                        className="inline-flex items-center gap-2 font-mono text-sm text-slate-400
                        hover:text-emerald-500 transition-colors duration-200 underline
                        underline-offset-4">
                        View all services & case studies →
                    </a>
                </motion.div>
            </div>
        </section>
    )
}