import { motion } from 'framer-motion';
import {
    BarChart3,
    TrendingUp,
    PieChart,
    LineChart,
    ArrowUpRight,
    Target,
    Zap,
    BrainCircuit,
    Filter,
    Download,
    Calendar
} from 'lucide-react';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    },
};

export function AnalyticsPage() {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-10 pb-20"
        >
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-primary-500 font-black text-xs uppercase tracking-widest">
                        <BarChart3 size={14} />
                        Data Intelligence
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black display-text tracking-tight text-slate-900 dark:text-white">
                        Analytique <span className="gradient-text-premium">IA-Driven</span>
                    </h1>
                    <p className="text-slate-500 dark:text-dark-muted font-medium text-lg max-w-2xl leading-relaxed">
                        Visualisez les performances de votre organisation et débloquez des insights prédictifs grâce à nos modèles de données.
                    </p>
                </div>

                <div className="flex gap-4">
                    <button className="btn-premium btn-premium-ghost">
                        <Calendar size={18} />
                        Période
                    </button>
                    <button className="btn-premium btn-premium-primary">
                        <Download size={18} />
                        Rapports Full Data
                    </button>
                </div>
            </motion.div>

            {/* Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Main Chart Placeholder */}
                <motion.div variants={itemVariants} className="lg:col-span-2">
                    <div className="premium-card p-10 h-full min-h-[450px] relative overflow-hidden flex flex-col">
                        <div className="flex items-center justify-between mb-10">
                            <div className="space-y-1">
                                <h3 className="text-xl font-black display-text text-slate-900 dark:text-white">Productivité vs Charge</h3>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Temps réel - 30 derniers jours</p>
                            </div>
                            <div className="flex gap-2">
                                <div className="px-3 py-1 rounded-lg bg-primary-500/10 text-primary-500 text-[10px] font-black uppercase tracking-widest border border-primary-500/10">Line</div>
                                <div className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-400 text-[10px] font-black uppercase tracking-widest">Bar</div>
                            </div>
                        </div>

                        <div className="flex-1 flex flex-col justify-end gap-1 px-2">
                            {/* Mock Chart Visualization */}
                            <div className="flex items-end gap-4 h-64">
                                {[60, 40, 80, 50, 90, 70, 85, 45, 75, 95, 65, 55].map((h, i) => (
                                    <div key={i} className="flex-1 bg-slate-100 dark:bg-white/5 rounded-t-xl relative group">
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${h}%` }}
                                            transition={{ delay: 0.5 + (i * 0.05), duration: 1 }}
                                            className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-xl opacity-80 group-hover:opacity-100 transition-opacity"
                                        />
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between mt-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <span>Jan</span>
                                <span>Juin</span>
                                <span>Déc</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Predictive Insights Card */}
                <motion.div variants={itemVariants} className="lg:col-span-1">
                    <div className="premium-card bg-slate-900 p-10 h-full relative overflow-hidden flex flex-col justify-between">
                        <div className="absolute top-0 right-0 w-full h-1/2 bg-primary-500/10 blur-[100px] rounded-full" />

                        <div className="relative z-10 space-y-8">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-2xl bg-primary-500/20 flex items-center justify-center text-primary-500">
                                    <BrainCircuit size={24} />
                                </div>
                                <h3 className="text-xl font-black display-text text-white">Insights Prédictifs</h3>
                            </div>

                            <div className="space-y-6">
                                {[
                                    { label: 'Attrition probable (Tech)', value: '+2.4%', color: 'text-amber-500' },
                                    { label: 'Besoin Recrutement Q2', value: '12-15', color: 'text-primary-500' },
                                    { label: 'Optimisation Workflow HR', value: '18%', color: 'text-emerald-500' },
                                ].map((insight, i) => (
                                    <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1 group hover:border-white/10 transition-all cursor-pointer">
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest uppercase">{insight.label}</p>
                                        <p className={`text-2xl font-black display-text ${insight.color}`}>{insight.value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button className="relative z-10 btn-premium btn-premium-primary w-full mt-8">Lancer Simulation</button>
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                    { icon: Target, label: 'KPI Atteinte', value: '94%', color: 'text-emerald-500' },
                    { icon: Zap, label: 'Vélocité Process', value: '12h', color: 'text-primary-500' },
                    { icon: LineChart, label: 'ROI Annuel', value: '+18.5%', color: 'text-accent-purple' },
                    { icon: TrendingUp, label: 'Engagement', value: '8.2', color: 'text-pink-500' },
                ].map((kpi, i) => (
                    <motion.div key={i} variants={itemVariants} className="premium-card p-6 flex flex-col items-center text-center group">
                        <div className={`w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center mb-4 group-hover:bg-slate-900 dark:group-hover:bg-white transition-all ${kpi.color}`}>
                            <kpi.icon size={22} className="group-hover:text-white dark:group-hover:text-slate-900" />
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{kpi.label}</p>
                        <p className="text-2xl font-black display-text text-slate-900 dark:text-white tracking-tight">{kpi.value}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
