import { motion } from 'framer-motion';
import {
    Calendar,
    Clock,
    QrCode,
    MapPin,
    CheckCircle2,
    XCircle,
    Filter,
    Download,
    AlertCircle,
    TrendingUp,
    History,
    Smartphone
} from 'lucide-react';

const attendanceHistory = [
    { id: 1, user: 'Karim Alaoui', type: 'Arrivée', time: '08:45', date: '05 Fév', status: 'On-time', location: 'Bureau Casablanca' },
    { id: 2, user: 'Sofia Benali', type: 'Arrivée', time: '09:12', date: '05 Fév', status: 'Late', location: 'Remote' },
    { id: 3, user: 'Yassir Tazi', type: 'Départ', time: '18:05', date: '04 Fév', status: 'On-time', location: 'Bureau Casablanca' },
    { id: 4, user: 'Laila Benzekri', type: 'Arrivée', time: '08:55', date: '05 Fév', status: 'On-time', location: 'Office Rabat' },
    { id: 5, user: 'Ahmed Mansouri', type: 'Congé', time: '-', date: '05 Fév', status: 'Approved', location: '-' },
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

export function AttendancePage() {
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
                        <Calendar size={14} />
                        Gestion du Temps
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black display-text tracking-tight text-slate-900 dark:text-white">
                        Temps & <span className="gradient-text-premium">Présence</span>
                    </h1>
                    <p className="text-slate-500 dark:text-dark-muted font-medium text-lg max-w-2xl leading-relaxed">
                        Suivi intelligent des présences, génération de QR codes quotidiens et gestion automatisée des absences.
                    </p>
                </div>

                <div className="flex gap-4">
                    <button className="btn-premium btn-premium-ghost">
                        <Download size={18} />
                        Exporter Rapport
                    </button>
                    <button className="btn-premium btn-premium-primary">
                        <QrCode size={18} />
                        Générer QR Code
                    </button>
                </div>
            </motion.div>

            {/* Main Grid: QR & Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">

                {/* Daily QR Code Section */}
                <motion.div variants={itemVariants} className="lg:col-span-1">
                    <div className="premium-card bg-slate-900 h-full relative p-10 overflow-hidden flex flex-col items-center justify-center text-center">
                        <div className="absolute top-0 right-0 w-full h-full bg-primary-500/5 blur-[80px] rounded-full" />

                        <p className="text-xs font-black uppercase tracking-widest text-primary-500 mb-8">Pointage Quotidien</p>

                        <div className="relative group cursor-pointer mb-10">
                            <div className="absolute -inset-8 bg-primary-500/20 rounded-full blur-2xl group-hover:bg-primary-500/30 transition-all" />
                            <div className="relative w-56 h-56 glass-v2 rounded-[2.5rem] border-white/20 p-8 flex items-center justify-center animate-float">
                                <QrCode size={120} className="text-white opacity-90" />
                            </div>
                        </div>

                        <h3 className="text-2xl font-black text-white display-text mb-2 animate-reveal">QR Code du Jour</h3>
                        <p className="text-slate-400 font-bold text-sm max-w-[200px] mb-8">Scannez ce code pour enregistrer votre arrivée ou départ.</p>

                        <div className="flex items-center gap-4 text-white text-xs font-black uppercase tracking-widest px-6 py-3 rounded-2xl bg-white/5 border border-white/10">
                            <Clock size={16} className="text-primary-500" />
                            Expire dans: 05:24
                        </div>
                    </div>
                </motion.div>

                {/* Attendance Stats */}
                <motion.div variants={itemVariants} className="lg:col-span-2 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="premium-card p-8 group">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                                    <CheckCircle2 size={24} />
                                </div>
                                <div className="flex items-center gap-1 text-emerald-500 font-black text-xs">
                                    <TrendingUp size={14} /> +3.2%
                                </div>
                            </div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Taux de Présence Global</p>
                            <p className="text-4xl font-black display-text text-slate-900 dark:text-white">96.4%</p>
                            <div className="h-1.5 w-full bg-slate-100 dark:bg-white/5 rounded-full mt-6 overflow-hidden">
                                <div className="h-full w-[96.4%] bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                            </div>
                        </div>

                        <div className="premium-card p-8 group">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500">
                                    <AlertCircle size={24} />
                                </div>
                                <div className="px-2 py-1 bg-red-500/10 text-red-500 rounded-lg text-[10px] font-black uppercase tracking-widest border border-red-500/20">
                                    Alertes Actives
                                </div>
                            </div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Dépassement de Quotas</p>
                            <p className="text-4xl font-black display-text text-slate-900 dark:text-white">08</p>
                            <p className="text-xs font-bold text-red-500 mt-4 flex items-center gap-1">
                                <Smartphone size={12} /> SMS envoyés automatiquement
                            </p>
                        </div>
                    </div>

                    {/* Quick Filter Bar */}
                    <div className="flex flex-wrap items-center gap-4">
                        <button className="px-6 py-3 rounded-2xl bg-slate-900 text-white font-black text-xs uppercase tracking-widest shadow-xl">Tout voir</button>
                        <button className="px-6 py-3 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-dark-muted font-bold text-xs uppercase tracking-widest hover:border-primary-500 hover:text-primary-500 transition-all">Retards</button>
                        <button className="px-6 py-3 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-dark-muted font-bold text-xs uppercase tracking-widest hover:border-primary-500 hover:text-primary-500 transition-all">Remote</button>
                        <button className="md:ml-auto w-12 h-12 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400">
                            <Filter size={18} />
                        </button>
                    </div>

                    {/* History List */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-black display-text text-slate-900 dark:text-white flex items-center gap-3">
                            Historique Récent
                            <History size={18} className="text-slate-400" />
                        </h3>

                        <div className="grid gap-4">
                            {attendanceHistory.map(entry => (
                                <div key={entry.id} className="premium-card group hover:scale-[1.01] transition-all p-5 flex items-center gap-6">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black ${entry.type === 'Arrivée' ? 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600' :
                                            entry.type === 'Départ' ? 'bg-blue-100 dark:bg-blue-500/10 text-blue-600' :
                                                'bg-amber-100 dark:bg-amber-500/10 text-amber-600'
                                        }`}>
                                        {entry.type === 'Arrivée' ? 'ARR' : entry.type === 'Départ' ? 'DEP' : 'ABS'}
                                    </div>

                                    <div className="flex-1">
                                        <p className="text-slate-900 dark:text-white font-black uppercase tracking-tight text-sm">{entry.user}</p>
                                        <div className="flex items-center gap-4 mt-1">
                                            <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                                                <Clock size={10} /> {entry.time}
                                            </span>
                                            <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                                                <MapPin size={10} /> {entry.location}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <div className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${entry.status === 'On-time' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10' :
                                                entry.status === 'Approved' ? 'bg-blue-500/10 text-blue-500 border-blue-500/10' :
                                                    'bg-red-500/10 text-red-500 border-red-500/10'
                                            }`}>
                                            {entry.status}
                                        </div>
                                        <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase">{entry.date}</p>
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
