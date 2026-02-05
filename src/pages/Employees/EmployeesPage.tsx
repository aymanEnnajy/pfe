import { motion } from 'framer-motion';
import {
    Users as UsersIcon,
    Search,
    UserPlus,
    Mail,
    MapPin,
    Calendar,
    MoreVertical,
    Briefcase,
    ShieldCheck,
    Star
} from 'lucide-react';

const employees = [
    { id: 1, name: 'Sofia Mansouri', role: 'Lead Developer', dept: 'Engineering', location: 'Casablanca', status: 'Active', avatar: 'SM' },
    { id: 2, name: 'Karim Alaoui', role: 'UI/UX Designer', dept: 'Design', location: 'Rabat', status: 'Active', avatar: 'KA' },
    { id: 3, name: 'Yassir Tazi', role: 'Security Engineer', dept: 'Engineering', location: 'Casablanca', status: 'Active', avatar: 'YT' },
    { id: 4, name: 'Laila Benzekri', role: 'HR Manager', dept: 'Human Resources', location: 'Remote', status: 'On Leave', avatar: 'LB' },
    { id: 5, name: 'Ahmed Mansouri', role: 'DevOps Engineer', dept: 'Engineering', location: 'Casablanca', status: 'Active', avatar: 'AM' },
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

export function EmployeesPage() {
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
                        <UsersIcon size={14} />
                        Annuaire
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black display-text tracking-tight text-slate-900 dark:text-white">
                        Gestion des <span className="gradient-text-premium">Équipes</span>
                    </h1>
                    <p className="text-slate-500 dark:text-dark-muted font-medium text-lg max-w-2xl leading-relaxed">
                        Gérez vos ressources humaines et suivez l'évolution de vos talents à travers l'organisation.
                    </p>
                </div>

                <div className="flex gap-4">
                    <button className="btn-premium btn-premium-ghost">
                        <Calendar size={18} />
                        Organigramme
                    </button>
                    <button className="btn-premium btn-premium-primary">
                        <UserPlus size={18} />
                        Ajouter Employé
                    </button>
                </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="text" placeholder="Rechercher par nom, rôle, département..." className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 outline-none focus:border-primary-500 transition-all font-medium" />
                </div>
                <button className="px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 font-black text-xs uppercase tracking-widest">Département</button>
                <button className="px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 font-black text-xs uppercase tracking-widest">Statut</button>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {employees.map(employee => (
                    <motion.div key={employee.id} variants={itemVariants} className="premium-card group shadow-none hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-black/50 transition-all duration-500">
                        <div className="p-8">
                            <div className="flex items-start justify-between mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-white/5 dark:to-white/10 flex items-center justify-center text-slate-900 dark:text-white font-black text-xl border border-white/20">
                                    {employee.avatar}
                                </div>
                                <div className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${employee.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10' : 'bg-amber-500/10 text-amber-500 border-amber-500/10'
                                    }`}>
                                    {employee.status}
                                </div>
                            </div>

                            <div className="space-y-1 mb-6">
                                <h3 className="text-xl font-black display-text text-slate-900 dark:text-white uppercase tracking-tight">{employee.name}</h3>
                                <p className="text-primary-500 font-bold text-sm">{employee.role}</p>
                            </div>

                            <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-white/5">
                                <div className="flex items-center gap-3 text-slate-500 dark:text-dark-muted font-bold text-xs uppercase tracking-widest">
                                    <Briefcase size={14} className="text-slate-400" />
                                    {employee.dept}
                                </div>
                                <div className="flex items-center gap-3 text-slate-500 dark:text-dark-muted font-bold text-xs uppercase tracking-widest">
                                    <MapPin size={14} className="text-slate-400" />
                                    {employee.location}
                                </div>
                            </div>

                            <div className="mt-8 flex items-center gap-2">
                                <button className="flex-1 btn-premium-ghost py-2.5 text-xs">Profil</button>
                                <button className="w-11 h-11 rounded-xl border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 hover:text-primary-500 hover:border-primary-500 transition-all">
                                    <Mail size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
