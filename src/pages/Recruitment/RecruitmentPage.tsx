import { motion } from 'framer-motion';
import {
    Users,
    Search,
    FileUp,
    UserCheck,
    Star,
    Clock,
    ArrowUpRight,
    MoreHorizontal,
    Mail,
    Phone,
    Sparkles,
    TrendingUp,
    BrainCircuit
} from 'lucide-react';

const candidates = [
    {
        id: 1,
        name: 'Sofia Mansouri',
        role: 'Senior Full-Stack Developer',
        match: 98,
        status: 'High Match',
        avatar: 'SM',
        skills: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
        time: 'Il y a 2h'
    },
    {
        id: 2,
        name: 'Yassir Tazi',
        role: 'Product Manager',
        match: 85,
        status: 'Good Match',
        avatar: 'YT',
        skills: ['Agile', 'Jira', 'Strategy', 'Analytics'],
        time: 'Il y a 5h'
    },
    {
        id: 3,
        name: 'Laila Benzekri',
        role: 'UX Designer',
        match: 92,
        status: 'High Match',
        avatar: 'LB',
        skills: ['Figma', 'Prototyping', 'User Research'],
        time: 'Il y a 1 jour'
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
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    },
};

export function RecruitmentPage() {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-10 pb-20"
        >
            {/* Page Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-start justify-between gap-8">
                <div className="space-y-3">
                    <div className="flex items-center gap-2 text-primary-500 font-black text-xs uppercase tracking-widest">
                        <Sparkles size={14} />
                        Module IA
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black display-text tracking-tight text-slate-900 dark:text-white">
                        Talents & <span className="gradient-text-premium">Recrutement</span>
                    </h1>
                    <p className="text-slate-500 dark:text-dark-muted font-medium text-lg max-w-2xl leading-relaxed">
                        Exploitez la puissance du LLM pour analyser vos CVs et identifier instantanément les meilleurs profils.
                    </p>
                </div>

                <div className="flex flex-wrap gap-4">
                    <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                            <Search size={18} />
                        </div>
                        <input
                            type="text"
                            placeholder="Chercher un candidat..."
                            className="pl-12 pr-4 py-3 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:border-primary-500 outline-none w-64 transition-all"
                        />
                    </div>
                    <button className="btn-premium btn-premium-primary">
                        <FileUp size={20} />
                        Importer CVs
                    </button>
                </div>
            </motion.div>

            {/* IA Recommendation Section */}
            <motion.div variants={itemVariants} className="premium-card bg-slate-900 relative p-10 overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-500/10 blur-[100px] rounded-full" />

                <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
                    <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-white shadow-2xl shadow-primary-500/20 shrink-0">
                        <BrainCircuit size={40} />
                    </div>
                    <div className="flex-1 space-y-4 text-center lg:text-left">
                        <h2 className="text-3xl font-black display-text text-white">Analyse IA "Best Candidate"</h2>
                        <p className="text-slate-400 font-medium max-w-xl">
                            Notre algorithme a analysé 124 nouveaux profils aujourd'hui. 3 candidats correspondent à plus de 90% à vos offres actives.
                        </p>
                    </div>
                    <div className="flex gap-6">
                        <div className="text-center">
                            <p className="text-primary-500 text-3xl font-black display-text">124</p>
                            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">Parsés</p>
                        </div>
                        <div className="text-center">
                            <p className="text-emerald-500 text-3xl font-black display-text">3</p>
                            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">Top Match</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Candidates List */}
            <div className="space-y-6">
                <motion.h3 variants={itemVariants} className="text-xl font-black display-text text-slate-900 dark:text-white flex items-center gap-3">
                    Candidats Récents
                    <span className="text-slate-400 text-sm font-bold">(24)</span>
                </motion.h3>

                <div className="grid gap-4">
                    {candidates.map((candidate) => (
                        <motion.div
                            key={candidate.id}
                            variants={itemVariants}
                            className="premium-card group hover:bg-slate-50 dark:hover:bg-white/5 transition-all duration-300"
                        >
                            <div className="p-6 flex flex-col md:flex-row md:items-center gap-8">
                                <div className="flex items-center gap-6 flex-1">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-white/5 dark:to-white/10 flex items-center justify-center text-slate-800 dark:text-white font-black text-xl shadow-lg border border-white/20">
                                        {candidate.avatar}
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-black text-slate-900 dark:text-white group-hover:text-primary-500 transition-colors uppercase tracking-tight">
                                            {candidate.name}
                                        </h4>
                                        <p className="text-slate-500 dark:text-dark-muted font-bold text-sm tracking-tight">{candidate.role}</p>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {candidate.skills.map(skill => (
                                                <span key={skill} className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-white/10 text-[10px] font-black text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-white/5 uppercase tracking-tighter">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-10">
                                    <div className="text-right space-y-1">
                                        <div className="flex items-center gap-2 justify-end">
                                            <p className="text-2xl font-black display-text text-slate-900 dark:text-white">{candidate.match}%</p>
                                            <Star size={16} className="text-amber-500 fill-amber-500" />
                                        </div>
                                        <div className="px-3 py-1 bg-primary-500/10 text-primary-500 rounded-lg text-[10px] font-black uppercase tracking-widest border border-primary-500/20">
                                            {candidate.status}
                                        </div>
                                    </div>

                                    <div className="flex gap-2">
                                        <button className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-white/10 hover:bg-primary-500 hover:text-white flex items-center justify-center text-slate-400 transition-all duration-300">
                                            <Mail size={20} />
                                        </button>
                                        <button className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-white/10 hover:bg-primary-500 hover:text-white flex items-center justify-center text-slate-400 transition-all duration-300">
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.button variants={itemVariants} className="w-full py-4 rounded-2xl bg-white dark:bg-white/5 border-2 border-dashed border-slate-200 dark:border-white/10 text-slate-400 font-black uppercase tracking-widest text-xs hover:border-primary-500 hover:text-primary-500 transition-all">
                    Voir plus de candidats
                </motion.button>
            </div>

            {/* Analytics Mini-Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { icon: Users, label: 'Pipeline de Recrutement', value: '456', trend: '+15%', color: 'text-primary-500' },
                    { icon: Clock, label: 'Temps Moyen d\'Embauche', value: '18j', trend: '-4j', color: 'text-amber-500' },
                    { icon: UserCheck, label: 'Offres Acceptées', value: '12', trend: '+2', color: 'text-emerald-500' },
                ].map((item, i) => (
                    <motion.div key={i} variants={itemVariants} className="premium-card p-8 group">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-4 rounded-2xl bg-slate-100 dark:bg-white/5 group-hover:bg-slate-900 dark:group-hover:bg-white transition-all ${item.color}`}>
                                <item.icon size={24} className="group-hover:text-white dark:group-hover:text-slate-900" />
                            </div>
                            <div className="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded-lg text-xs font-black uppercase tracking-tighter">
                                {item.trend}
                            </div>
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{item.label}</p>
                        <p className="text-3xl font-black display-text text-slate-900 dark:text-white">{item.value}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
