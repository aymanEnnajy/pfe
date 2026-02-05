import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    Users,
    Workflow,
    UserSearch,
    CalendarClock,
    Wallet,
    BarChart3,
    ChevronLeft,
    ChevronRight,
    Briefcase,
    Sparkles,
    Settings
} from 'lucide-react';

interface NavItem {
    name: string;
    href: string;
    icon: React.ElementType;
    badge?: string;
    highlight?: boolean;
}

const navigation: NavItem[] = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Workflows', href: '/workflows', icon: Workflow },
    { name: 'Candidats', href: '/recruitment', icon: UserSearch, badge: 'IA' },
    { name: 'Présences', href: '/attendance', icon: CalendarClock },
    { name: 'Paie & Bonus', href: '/payroll', icon: Wallet, highlight: true },
    { name: 'Équipes', href: '/employees', icon: Users },
    { name: 'Intelligent Data', href: '/analytics', icon: BarChart3 },
    { name: 'Paramètres', href: '/settings', icon: Settings },
];

interface SidebarProps {
    collapsed: boolean;
    onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
    const location = useLocation();

    return (
        <motion.aside
            initial={false}
            animate={{ width: collapsed ? 100 : 300 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-0 top-0 h-screen glass-v2 z-40 flex flex-col border-r-0 shadow-none"
        >
            {/* Mesh background for sidebar */}
            <div className="absolute inset-0 bg-slate-50/50 dark:bg-dark-bg/50 -z-10" />

            {/* Brand Header */}
            <div className="h-24 flex items-center px-6 mb-4">
                <div className="flex items-center gap-4">
                    <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-600 to-indigo-700 flex items-center justify-center shadow-xl shadow-primary-500/30 shrink-0"
                    >
                        <Briefcase className="w-6 h-6 text-white" />
                    </motion.div>
                    <AnimatePresence mode="wait">
                        {!collapsed && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                className="overflow-hidden"
                            >
                                <h1 className="font-black display-text text-xl tracking-tight text-slate-900 dark:text-white leading-none">JOB IN TECH</h1>
                                <p className="text-[10px] uppercase font-black tracking-widest text-primary-500 mt-1">Intelligent BPM</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 space-y-2 overflow-y-auto scrollbar-hide py-4">
                {navigation.map((item) => {
                    const isActive = location.pathname === item.href ||
                        (item.href !== '/' && location.pathname.startsWith(item.href));

                    return (
                        <NavLink
                            key={item.href}
                            to={item.href}
                            className={`
                group flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-500 relative overflow-hidden
                ${isActive
                                    ? 'bg-slate-900 text-white shadow-xl dark:bg-white dark:text-slate-900 shadow-slate-900/10'
                                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-white/5'
                                }
              `}
                        >
                            <item.icon className={`w-5 h-5 transition-transform duration-500 group-hover:scale-110 ${isActive ? 'scale-110' : ''}`} />

                            <AnimatePresence mode="wait">
                                {!collapsed && (
                                    <motion.span
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        className="font-bold text-sm tracking-tight"
                                    >
                                        {item.name}
                                    </motion.span>
                                )}
                            </AnimatePresence>

                            {item.badge && !collapsed && (
                                <span className="ml-auto flex items-center gap-1 bg-primary-500/10 text-primary-500 px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-tighter border border-primary-500/20">
                                    <Sparkles size={10} />
                                    {item.badge}
                                </span>
                            )}

                            {/* Active Indicator */}
                            {isActive && (
                                <motion.div
                                    layoutId="sidebar-active"
                                    className="absolute left-0 w-1 h-8 bg-primary-500 rounded-r-full"
                                />
                            )}
                        </NavLink>
                    );
                })}
            </nav>

            {/* Footer / User Profile Area */}
            <div className="p-4 border-t border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-dark-surface/50">
                <button
                    onClick={onToggle}
                    className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-white/5 transition-all group"
                >
                    {collapsed ? (
                        <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    ) : (
                        <>
                            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <span className="text-sm font-bold tracking-tight">Collapse View</span>
                        </>
                    )}
                </button>
            </div>
        </motion.aside>
    );
}
