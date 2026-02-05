import { motion } from 'framer-motion';
import {
    Users,
    Workflow,
    UserCheck,
    CalendarCheck,
    TrendingUp,
    TrendingDown,
    ArrowUpRight,
    Sparkles,
    Zap
} from 'lucide-react';

const stats = [
    {
        title: 'Employés Actifs',
        value: '156',
        change: '+12%',
        trend: 'up',
        icon: Users,
        color: 'from-blue-500 to-primary-600',
        glow: 'bg-blue-500/20'
    },
    {
        title: 'Workflows Actifs',
        value: '24',
        change: '+5%',
        trend: 'up',
        icon: Workflow,
        color: 'from-purple-500 to-accent-purple',
        glow: 'bg-purple-500/20'
    },
    {
        title: 'Candidats IA',
        value: '43',
        change: '+23%',
        trend: 'up',
        icon: UserCheck,
        color: 'from-emerald-500 to-teal-600',
        glow: 'bg-emerald-500/20'
    },
    {
        title: 'Présence Hebdo',
        value: '94%',
        change: '-2%',
        trend: 'down',
        icon: CalendarCheck,
        color: 'from-orange-500 to-amber-600',
        glow: 'bg-orange-500/20'
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export function DashboardPage() {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-10 pb-20"
        >
            {/* Page Header with Animation */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-primary-500 font-black text-xs uppercase tracking-widest">
                        <Zap size={14} />
                        Système Opérationnel
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black display-text tracking-tight text-slate-900 dark:text-white">
                        Dashboard <span className="gradient-text-premium">Intelligent</span>
                    </h1>
                    <p className="text-slate-500 dark:text-dark-muted font-medium text-lg max-w-2xl">
                        Orchestrez vos ressources et optimisez vos processus avec l'intelligence artificielle de Job In Tech.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button className="btn-premium btn-premium-ghost">Aperçu Rapports</button>
                    <button className="btn-premium btn-premium-primary">Nouveau Processus</button>
                </div>
            </motion.div>

            {/* Stats Grid - High Impact */}
            <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
                {stats.map((stat, index) => (
                    <div key={stat.title} className="premium-card group hover:scale-[1.02] active:scale-95 transition-all duration-500">
                        <div className="p-8 relative overflow-hidden">
                            {/* Internal Glow */}
                            <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full ${stat.glow} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

                            <div className="flex items-start justify-between mb-8">
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-xl shadow-slate-900/10 group-hover:rotate-6 transition-transform duration-500`}>
                                    <stat.icon className="w-7 h-7" />
                                </div>
                                {stat.trend === 'up' ? (
                                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-black text-xs tracking-tighter">
                                        <TrendingUp size={14} /> {stat.change}
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-red-500 border border-red-500/20 font-black text-xs tracking-tighter">
                                        <TrendingDown size={14} /> {stat.change}
                                    </div>
                                )}
                            </div>

                            <div className="space-y-1">
                                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">{stat.title}</h3>
                                <p className="text-4xl font-black display-text text-slate-900 dark:text-white">{stat.value}</p>
                            </div>
                        </div>

                        {/* Progress Bar Mock */}
                        <div className="h-1.5 w-full bg-slate-100 dark:bg-white/5">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '70%' }}
                                transition={{ delay: 0.5 + index * 0.1, duration: 1.5 }}
                                className={`h-full bg-gradient-to-r ${stat.color}`}
                            />
                        </div>
                    </div>
                ))}
            </motion.div>

            {/* Main Sections Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">

                {/* Recruitment Module Feature - High Visibility */}
                <motion.div variants={itemVariants} className="xl:col-span-2">
                    <div className="premium-card bg-slate-900 relative min-h-[400px] flex items-center p-12 overflow-hidden">
                        {/* Background elements */}
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-500/10 blur-[120px] rounded-full" />
                        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent-purple/10 blur-[100px] rounded-full" />

                        <div className="relative z-10 w-full lg:w-3/5 space-y-8">
                            <div className="flex items-center gap-3">
                                <div className="px-3 py-1 bg-primary-500 text-white rounded-lg text-[10px] font-black uppercase tracking-widest">IA Active</div>
                                <div className="text-slate-400 text-sm font-bold">Parsing CV en temps réel</div>
                            </div>

                            <h2 className="text-4xl md:text-5xl font-black display-text text-white leading-tight">
                                Recrutez le <span className="text-primary-500">meilleur</span> talent instantanément.
                            </h2>

                            <p className="text-slate-400 text-lg font-medium leading-relaxed">
                                Notre intelligence artificielle analyse des milliers de CVs pour vous suggérer les profils les plus adaptés à vos besoins.
                            </p>

                            <div className="flex items-center gap-4">
                                <button className="btn-premium btn-premium-primary px-10">Lancer l'Analyse</button>
                                <button className="text-white font-bold hover:text-primary-500 transition-colors flex items-center gap-2 group">
                                    Voir Démonstration <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </button>
                            </div>
                        </div>

                        {/* Mock UI Element - Abstract representation */}
                        <div className="absolute right-12 bottom-12 hidden lg:block w-72 h-80 glass-v2 rounded-[2rem] border-white/10 p-6 -rotate-6 group hover:rotate-0 transition-transform duration-700">
                            <div className="space-y-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-primary-500 animate-pulse-glow" />
                                    <div className="space-y-1">
                                        <div className="w-24 h-3 bg-white/20 rounded-full" />
                                        <div className="w-16 h-2 bg-white/10 rounded-full" />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="h-1 bg-white/5 rounded-full" />
                                    ))}
                                </div>
                                <div className="p-4 rounded-2xl bg-primary-500/20 border border-primary-500/20">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-primary-500 mb-2">Score IA</p>
                                    <p className="text-2xl font-black text-white">98% Match</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Pending Actions List */}
                <motion.div variants={itemVariants}>
                    <div className="premium-card h-full">
                        <div className="p-8 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
                            <h2 className="text-xl font-black display-text text-slate-900 dark:text-white">Actions IA</h2>
                            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400">
                                <Sparkles size={16} />
                            </div>
                        </div>

                        <div className="p-8 space-y-6">
                            {[
                                { title: 'Approbation Congés', desc: '3 demandes critiques', color: 'bg-primary-500' },
                                { title: 'Calcul Paie Q1', desc: 'Différences détectées', color: 'bg-accent-purple' },
                                { title: 'Validation RH', desc: 'Nouveau profil Senior', color: 'bg-emerald-500' },
                            ].map((task, i) => (
                                <div key={i} className="group cursor-pointer">
                                    <div className="flex items-center gap-4 mb-3">
                                        <div className={`w-3 h-3 rounded-full ${task.color}`} />
                                        <p className="font-bold text-slate-900 dark:text-white">{task.title}</p>
                                    </div>
                                    <div className="pl-7">
                                        <p className="text-sm text-slate-500 dark:text-dark-muted font-medium mb-4">{task.desc}</p>
                                        <div className="h-2 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ x: '-100%' }}
                                                animate={{ x: '0%' }}
                                                transition={{ delay: 1 + i * 0.2, duration: 1 }}
                                                className={`h-full w-4/5 ${task.color}`}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <button className="w-full btn-premium btn-premium-ghost mt-4">Toutes les Tâches</button>
                        </div>
                    </div>
                </motion.div>
            </div>

        </motion.div>
    );
}
