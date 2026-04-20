import { Zap } from 'lucide-react'

export default function Footer({ isDark }) {
    return (
        <footer className={`py-12 px-6 border-t transition-colors duration-300
                        ${isDark ? 'bg-slate-950 border-slate-800'
                : 'bg-slate-900 border-slate-800'}`}>
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-2">
                    <Zap size={16} className="text-emerald-400" />
                    <span className="font-display font-bold text-lg text-white tracking-wide">
                        NEXUS <span className="text-emerald-400">OPERATIONS</span>
                    </span>
                </div>
                <p className="text-sm text-slate-500 text-center">
                    Supply Chain · ESG · Digital Twin Operations
                </p>
                <p className="font-mono text-xs text-slate-600">© 2026 Nexus Operations</p>
            </div>
        </footer>
    )
}