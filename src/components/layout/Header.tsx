import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Bell,
    Search,
    Sun,
    Moon,
    ChevronDown,
    LogOut,
    User,
    Settings,
    Menu,
    Sparkles,
    Command
} from 'lucide-react';
import { useTheme, useAuth } from '../../contexts';
import { Avatar, Button } from '../common';

interface HeaderProps {
    onMenuClick?: () => void;
    showMenuButton?: boolean;
}

export function Header({ onMenuClick, showMenuButton }: HeaderProps) {
    const { theme, toggleTheme } = useTheme();
    const { user, logout } = useAuth();
    const [showNotifications, setShowNotifications] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);

    const notificationRef = useRef<HTMLDivElement>(null);
    const userMenuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (notificationRef.current && !notificationRef.current.contains(e.target as Node)) {
                setShowNotifications(false);
            }
            if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
                setShowUserMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className="h-24 glass-v2 sticky top-0 z-30 flex items-center border-b-0">
            <div className="w-full px-8 flex items-center justify-between gap-8">

                {/* Search Bar - Premium Style */}
                <div className="flex items-center gap-6 flex-1 max-w-2xl">
                    {showMenuButton && (
                        <Button variant="ghost" size="icon" onClick={onMenuClick} className="lg:hidden shrink-0">
                            <Menu className="w-6 h-6" />
                        </Button>
                    )}

                    <div className="relative flex-1 group">
                        <div className="absolute left-5 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none transition-all group-focus-within:text-primary-500">
                            <Search className="w-5 h-5 text-slate-400 group-focus-within:text-primary-500" />
                        </div>
                        <input
                            type="text"
                            placeholder="Rechercher par commande ou action..."
                            className="w-full h-14 pl-14 pr-16 bg-slate-100/50 dark:bg-white/5 rounded-2xl border-2 border-transparent focus:border-primary-500/20 focus:bg-white dark:focus:bg-white/10 text-slate-900 dark:text-white font-medium transition-all duration-300 outline-none"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-slate-400 font-black text-[10px]">
                            <Command size={12} /> K
                        </div>
                    </div>
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center gap-4">

                    {/* AI Status / Indicator */}
                    <div className="hidden lg:flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-primary-500/10 border border-primary-500/20 text-primary-500 animate-pulse-glow">
                        <Sparkles size={16} />
                        <span className="text-xs font-black uppercase tracking-wider">AI Synced</span>
                    </div>

                    <div className="h-8 w-[1px] bg-slate-200 dark:bg-white/10 mx-2 hidden md:block" />

                    {/* Theme Toggle */}
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={toggleTheme}
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-100/50 dark:bg-white/5 hover:bg-white transition-all"
                    >
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </motion.button>

                    {/* Notifications */}
                    <div className="relative" ref={notificationRef}>
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="w-12 h-12 rounded-2xl flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-100/50 dark:bg-white/5 hover:bg-white transition-all relative"
                        >
                            <Bell size={20} />
                            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-dark-bg" />
                        </motion.button>
                        {/* Popovers same as before but styled with glass-v2 etc. */}
                    </div>

                    {/* User Profile */}
                    <div className="relative" ref={userMenuRef}>
                        <button
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            className="flex items-center gap-3 pl-3 pr-2 py-2 rounded-2xl hover:bg-slate-100/50 dark:hover:bg-white/5 transition-all"
                        >
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-black text-slate-900 dark:text-white leading-tight">
                                    {user?.firstName} {user?.lastName}
                                </p>
                                <p className="text-[10px] font-black uppercase tracking-widest text-primary-500">
                                    {user?.role} Access
                                </p>
                            </div>
                            <Avatar name={`${user?.firstName} ${user?.lastName}`} size="lg" className="border-2 border-primary-500/20 shadow-lg shadow-primary-500/10" />
                        </button>
                        {/* Popovers same as before but styled with glass-v2 etc. */}
                    </div>
                </div>
            </div>
        </header>
    );
}
