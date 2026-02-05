import { motion } from 'framer-motion';
import {
    Plus,
    Workflow,
    GitBranch,
    Play,
    Settings2,
    Clock,
    CheckCircle2,
    MoreVertical,
    ArrowRight,
    Shield,
    Zap
} from 'lucide-react';

const workflows = [
    {
        id: 1,
        name: 'Recrutement Standard',
        description: 'Processus de base pour l\'embauche de nouveaux talents.',
        steps: 6,
        active: 12,
        status: 'active',
        lastModified: 'Il y a 2h'
    },
    {
        id: 2,
        name: 'Approbation de Congés',
        description: 'Circuit de validation automatique pour les demandes d\'absence.',
        steps: 3,
        active: 45,
        status: 'active',
        lastModified: 'Il y a 5h'
    },
    {
        id: 3,
        name: 'Onboarding Employé',
        description: 'Série d\'étapes pour l\'intégration administrative et technique.',
        steps: 8,
        active: 5,
        status: 'draft',
        lastModified: 'Hier'
    },
    {
        id: 4,
        name: 'Revision Salariale Q4',
        description: 'Processus annuel de révision des bonus et augmentations.',
        steps: 5,
        active: 0,
        status: 'active',
        lastModified: 'Il y a 3 jours'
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

export function WorkflowsPage() {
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
                        <GitBranch size={14} />
                        Orchestration
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black display-text tracking-tight text-slate-900 dark:text-white">
                        Moteur de <span className="gradient-text-premium">Processus</span>
                    </h1>
                    <p className="text-slate-500 dark:text-dark-muted font-medium text-lg max-w-2xl">
                        Créez, gérez et automatisez vos flux de travail métier avec une précision chirurgicale.
                    </p>
                </div>

                <button className="btn-premium btn-premium-primary">
                    <Plus size={20} />
                    Nouveau Workflow
                </button>
            </motion.div>

            {/* Grid of Workflows */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {workflows.map((workflow) => (
                    <motion.div
                        key={workflow.id}
                        variants={itemVariants}
                        className="premium-card group cursor-pointer"
                    >
                        <div className="p-8">
                            <div className="flex items-start justify-between mb-8">
                                <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-xl shadow-slate-900/10 group-hover:bg-primary-500 transition-colors duration-500">
                                    <Workflow size={28} />
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${workflow.status === 'active'
                                            ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                                            : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                                        }`}>
                                        {workflow.status === 'active' ? 'Opérationnel' : 'Brouillon'}
                                    </div>
                                    <button className="w-10 h-10 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 flex items-center justify-center text-slate-400">
                                        <MoreVertical size={20} />
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-primary-500 transition-colors">
                                    {workflow.name}
                                </h3>
                                <p className="text-slate-500 dark:text-dark-muted font-medium leading-relaxed">
                                    {workflow.description}
                                </p>
                            </div>

                            <div className="mt-8 grid grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-white/5">
                                <div className="text-center space-y-1">
                                    <p className="text-[10px] font-black text-slate-400 uppercase">Étapes</p>
                                    <p className="text-lg font-black text-slate-900 dark:text-white">{workflow.steps}</p>
                                </div>
                                <div className="text-center border-x border-slate-200 dark:border-white/10 space-y-1">
                                    <p className="text-[10px] font-black text-slate-400 uppercase">Instances</p>
                                    <p className="text-lg font-black text-primary-500">{workflow.active}</p>
                                </div>
                                <div className="text-center space-y-1">
                                    <p className="text-[10px] font-black text-slate-400 uppercase">Modifié</p>
                                    <p className="text-xs font-bold text-slate-500 dark:text-dark-muted mt-1">{workflow.lastModified}</p>
                                </div>
                            </div>

                            <div className="mt-8 flex items-center justify-between">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-dark-surface bg-slate-200 flex items-center justify-center text-[10px] font-black">
                                            U{i}
                                        </div>
                                    ))}
                                </div>
                                <button className="flex items-center gap-2 text-primary-500 font-bold text-sm group/btn">
                                    Ouvrir l'Éditeur
                                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Builder Showcase Section */}
            <motion.div variants={itemVariants} className="premium-card bg-slate-900 relative p-12 overflow-hidden min-h-[500px]">
                <div className="absolute top-0 right-0 w-2/3 h-full bg-primary-500/5 blur-[120px] rounded-full" />
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent-purple/5 blur-[100px] rounded-full" />

                <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center text-primary-500">
                                <Zap size={24} />
                            </div>
                            <h2 className="text-3xl font-black display-text text-white">Rule Engine IA</h2>
                        </div>
                        <p className="text-slate-400 text-lg font-medium leading-relaxed">
                            Laissez notre IA générer des transitions intelligentes basées sur vos objectifs métier. Définissez simplement l'entrée et le résultat souhaité.
                        </p>
                        <div className="space-y-4">
                            {[
                                { icon: Shield, text: 'Vérification de conformité automatique' },
                                { icon: Clock, text: 'Analyse des goulots d\'étranglement' },
                                { icon: CheckCircle2, text: 'Validation par consensus multi-niveaux' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-white font-bold">
                                    <item.icon size={20} className="text-primary-500" />
                                    {item.text}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative h-[350px] glass-v2 rounded-[3rem] border-white/10 p-8 flex flex-col justify-between overflow-hidden">
                        {/* Abstract workflow visualization */}
                        <div className="flex flex-col items-center gap-8 relative py-4">
                            <div className="w-full h-24 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center gap-4 relative">
                                <div className="w-10 h-10 rounded-lg bg-emerald-500 flex items-center justify-center text-white"><Play size={18} /></div>
                                <div className="space-y-1">
                                    <div className="w-32 h-2 bg-white/20 rounded-full" />
                                    <div className="w-20 h-1.5 bg-white/10 rounded-full" />
                                </div>
                                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-0.5 h-10 bg-gradient-to-b from-emerald-500 to-transparent" />
                            </div>

                            <div className="w-full h-24 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center gap-4 relative opacity-60">
                                <div className="w-10 h-10 rounded-lg bg-primary-500 flex items-center justify-center text-white"><Settings2 size={18} /></div>
                                <div className="space-y-1">
                                    <div className="w-32 h-2 bg-white/20 rounded-full" />
                                    <div className="w-20 h-1.5 bg-white/10 rounded-full" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
