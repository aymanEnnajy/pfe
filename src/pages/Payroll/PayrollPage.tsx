import { motion } from 'framer-motion';
import {
    Wallet,
    TrendingUp,
    ArrowUpRight,
    Download,
    FileText,
    DollarSign,
    Percent,
    Zap,
    Target,
    History,
    Info,
    ChevronRight,
    Calculator
} from 'lucide-react';

const salaryInsights = [
    { label: 'Paie Totale Mensuelle', value: '458,200 DH', trend: '+4.2%', color: 'text-primary-500', glow: 'bg-primary-500/10' },
    { label: 'Bonus IA Accordés', value: '32,500 DH', trend: '+12.5%', color: 'text-accent-purple', glow: 'bg-purple-500/10' },
    { label: 'Retenues Fiscales', value: '142,800 DH', trend: '+0.5%', color: 'text-slate-400', glow: 'bg-slate-500/10' },
];

const payrollTransactions = [
    { id: 1, employee: 'Sofia Mansouri', amount: '28,500 DH', date: '01 Fév 2026', type: 'Virement', status: 'Traité' },
    { id: 2, employee: 'Karim Alaoui', amount: '15,200 DH', date: '01 Fév 2026', type: 'Virement', status: 'Traité' },
    { id: 3, employee: 'Yassir Tazi', amount: '22,800 DH', date: '01 Fév 2026', type: 'Virement', status: 'Traité' },
    { id: 4, employee: 'Laila Benzekri', amount: '19,500 DH', date: '01 Fév 2026', type: 'Virement', status: 'En Attente' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    },
};

export function PayrollPage() {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-10 pb-20"
        >
            {/* Page Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-primary-500 font-black text-xs uppercase tracking-widest">
                        <Wallet size={14} />
                        Finances RH
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black display-text tracking-tight text-slate-900 dark:text-white">
                        Paie & <span className="gradient-text-premium">Bonus</span>
                    </h1>
                    <p className="text-slate-500 dark:text-dark-muted font-medium text-lg max-w-2xl leading-relaxed">
                        Calculateur de paie intelligent intégrant les performances, les bonus automatiques et la gestion fiscale.
                    </p>
                </div>

                <div className="flex gap-4">
                    <button className="btn-premium btn-premium-ghost">
                        <Calculator size={18} />
                        Simulateur
                    </button>
                    <button className="btn-premium btn-premium-primary">
                        <Zap size={18} />
                        Générer la Paie
                    </button>
                </div>
            </motion.div>

            {/* Main Insights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {salaryInsights.map((insight, i) => (
                    <motion.div key={i} variants={itemVariants} className="premium-card p-8 group overflow-hidden relative">
                        <div className={`absolute -right-4 -bottom-4 w-32 h-32 rounded-full ${insight.glow} blur-3xl`} />

                        <div className="flex items-center justify-between relative z-10">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{insight.label}</p>
                            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded-full text-[10px] font-black border border-emerald-500/10">
                                <TrendingUp size={12} /> {insight.trend}
                            </div>
                        </div>

                        <h3 className={`text-3xl font-black display-text mt-4 relative z-10 ${insight.color}`}>
                            {insight.value}
                        </h3>

                        <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary-500 mt-8 transition-colors relative z-10">
                            Voir détails <ChevronRight size={12} />
                        </button>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">

                {/* Payroll System Showcase */}
                <motion.div variants={itemVariants} className="xl:col-span-2">
                    <div className="premium-card p-10 bg-slate-900 relative h-full overflow-hidden flex flex-col justify-between min-h-[500px]">
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-500/10 blur-[120px] rounded-full" />

                        <div className="relative z-10 space-y-8">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-2xl bg-primary-500/20 flex items-center justify-center text-primary-500">
                                    <Target size={24} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black display-text text-white">Objectifs & Bonus IA</h2>
                                    <p className="text-slate-500 font-bold text-sm tracking-tight text-muted">Optimisation automatisée des incentives</p>
                                </div>
                            </div>

                            <p className="text-slate-400 font-medium text-lg leading-relaxed max-w-xl">
                                Notre moteur de calcul analyse les performances individuelles par rapport aux KPIs pour suggérer des bonus équitables automatiquement.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                                {[
                                    { icon: Percent, title: 'Calcul Performance', desc: 'Basé sur 12 KPIs métiers' },
                                    { icon: FileText, title: 'Conformité Fiscale', desc: 'Mise à jour loi de finance 2026' },
                                ].map((item, i) => (
                                    <div key={i} className="p-6 rounded-[2rem] bg-white/5 border border-white/10 group hover:border-primary-500/50 transition-all duration-500">
                                        <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center text-primary-500 mb-4 group-hover:scale-110 transition-transform">
                                            <item.icon size={20} />
                                        </div>
                                        <h4 className="font-black text-white text-sm uppercase tracking-tight mb-1">{item.title}</h4>
                                        <p className="text-slate-500 text-xs font-bold leading-relaxed">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative z-10 mt-12 flex flex-wrap gap-4">
                            <button className="btn-premium btn-premium-primary px-8">Exploiter les Données</button>
                            <button className="btn-premium btn-premium-ghost text-white border-white/10 hover:bg-white/5 px-8">Configuration</button>
                        </div>
                    </div>
                </motion.div>

                {/* Recent Transactions List */}
                <motion.div variants={itemVariants}>
                    <div className="premium-card h-full">
                        <div className="p-8 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
                            <h2 className="text-xl font-black display-text text-slate-900 dark:text-white">Transactions</h2>
                            <button className="text-primary-500 hover:text-primary-600 transition-colors">
                                <History size={20} />
                            </button>
                        </div>

                        <div className="p-8 space-y-6">
                            {payrollTransactions.map((tx) => (
                                <div key={tx.id} className="group cursor-pointer">
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="font-black text-slate-900 dark:text-white uppercase tracking-tight text-sm group-hover:text-primary-500 transition-colors">{tx.employee}</p>
                                        <p className="font-black text-slate-900 dark:text-white text-sm">{tx.amount}</p>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase">{tx.date}</span>
                                            <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-white/10" />
                                            <span className="text-[10px] font-bold text-slate-400 tracking-widest">{tx.type}</span>
                                        </div>
                                        <div className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest border ${tx.status === 'Traité' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10' : 'bg-amber-500/10 text-amber-500 border-amber-500/10'
                                            }`}>
                                            {tx.status}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <div className="mt-8 p-5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-primary-500/10 flex items-center justify-center text-primary-500 shrink-0">
                                    <Info size={16} />
                                </div>
                                <p className="text-[11px] font-bold text-slate-500 dark:text-dark-muted leading-relaxed">
                                    Note : La date prochaine de versement est prévue pour le <span className="text-primary-500 font-black">28 Février</span>. Toutes les retenues ont été synchronisées.
                                </p>
                            </div>

                            <button className="w-full btn-premium btn-premium-ghost mt-4 border-dashed">
                                <Download size={16} /> Télécharger Tous les Bulletins
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
