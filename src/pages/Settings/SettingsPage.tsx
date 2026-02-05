import { motion } from 'framer-motion';
import {
    Settings,
    User,
    Lock,
    Bell,
    Globe,
    Shield,
    Smartphone,
    Moon,
    Save,
    Zap,
    ChevronRight
} from 'lucide-react';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    },
};

export function SettingsPage() {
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
                        <Settings size={14} />
                        Système
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black display-text tracking-tight text-slate-900 dark:text-white">
                        Configuration <span className="gradient-text-premium">Générale</span>
                    </h1>
                    <p className="text-slate-500 dark:text-dark-muted font-medium text-lg max-w-2xl leading-relaxed">
                        Personnalisez votre expérience et gérez les paramètres de sécurité de votre organisation.
                    </p>
                </div>

                <button className="btn-premium btn-premium-primary">
                    <Save size={18} />
                    Enregistrer
                </button>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Settings Navigation */}
                <motion.div variants={itemVariants} className="lg:col-span-1 space-y-2">
                    {[
                        { icon: User, label: 'Compte Personnel', active: true },
                        { icon: Shield, label: 'Sécurité & Accès', active: false },
                        { icon: Bell, label: 'Notifications', active: false },
                        { icon: Globe, label: 'Langue & Région', active: false },
                        { icon: Smartphone, label: 'Appareils Connectés', active: false },
                        { icon: Zap, label: 'Intégrations IA', active: false },
                    ].map(item => (
                        <button
                            key={item.label}
                            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 font-bold text-sm ${item.active
                                    ? 'bg-slate-900 text-white shadow-xl dark:bg-white dark:text-slate-900'
                                    : 'text-slate-500 hover:bg-slate-100 dark:text-dark-muted dark:hover:bg-white/5'
                                }`}
                        >
                            <item.icon size={18} />
                            {item.label}
                        </button>
                    ))}
                </motion.div>

                {/* Settings Content Area */}
                <motion.div variants={itemVariants} className="lg:col-span-3 space-y-8">
                    <div className="premium-card p-10">
                        <h3 className="text-xl font-black display-text text-slate-900 dark:text-white mb-8 border-b border-slate-100 dark:border-white/5 pb-6 text-sm uppercase tracking-widest">Profil Public</h3>

                        <div className="space-y-8">
                            <div className="flex flex-col md:flex-row gap-10 items-start">
                                <div className="relative group">
                                    <div className="w-32 h-32 rounded-[2.5rem] bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 group-hover:border-primary-500 transition-all cursor-pointer overflow-hidden">
                                        <User size={48} className="group-hover:scale-110 transition-transform" />
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center text-white border-4 border-white dark:border-dark-surface shadow-lg">
                                        <Plus size={20} />
                                    </div>
                                </div>

                                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-1">Prénom</label>
                                        <input type="text" defaultValue="Sofia" className="input-premium py-3" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-1">Nom</label>
                                        <input type="text" defaultValue="Mansouri" className="input-premium py-3" />
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-1">Email Professionnel</label>
                                        <input type="email" defaultValue="sofia.m@jobintech.com" className="input-premium py-3" />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-1">Bio / Résumé</label>
                                <textarea rows={4} className="input-premium py-4 resize-none" defaultValue="Senior Full-Stack Developer passionnée par l'intelligence artificielle et l'optimisation des flux de travail RH."></textarea>
                            </div>
                        </div>
                    </div>

                    <div className="premium-card p-10">
                        <h3 className="text-xl font-black display-text text-slate-900 dark:text-white mb-8 border-b border-slate-100 dark:border-white/5 pb-6 text-sm uppercase tracking-widest">Préférences Interface</h3>

                        <div className="space-y-6">
                            {[
                                { label: 'Mode Sombre Automatique', desc: 'S\'adapte selon les paramètres du système.', icon: Moon },
                                { label: 'Notifications Push', desc: 'Recevoir des alertes pour les nouveaux workflows.', icon: Bell },
                                { label: 'Authentification 2FA', desc: 'Ajouter une couche de sécurité supplémentaire.', icon: Lock },
                            ].map((pref, i) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/10 flex items-center justify-center text-slate-500 group-hover:text-primary-500 transition-colors">
                                            <pref.icon size={18} />
                                        </div>
                                        <div>
                                            <p className="font-black text-slate-900 dark:text-white text-sm uppercase tracking-tight">{pref.label}</p>
                                            <p className="text-[11px] font-bold text-slate-400">{pref.desc}</p>
                                        </div>
                                    </div>
                                    <div className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" defaultChecked={i === 0} />
                                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-500"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

function Plus({ size }: { size: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
    );
}
