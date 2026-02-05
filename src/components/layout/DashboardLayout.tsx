import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function DashboardLayout() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-dark-bg relative">
            {/* Universal Mesh Background */}
            <div className="mesh-gradient" />

            {/* Desktop Sidebar */}
            <div className="hidden lg:block">
                <Sidebar
                    collapsed={sidebarCollapsed}
                    onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
                />
            </div>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="lg:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* Mobile Sidebar */}
            <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: mobileMenuOpen ? 0 : '-100%' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="lg:hidden fixed inset-y-0 left-0 z-50"
            >
                <Sidebar
                    collapsed={false}
                    onToggle={() => setMobileMenuOpen(false)}
                />
            </motion.div>

            {/* Main Content Area */}
            <motion.div
                initial={false}
                animate={{
                    marginLeft: sidebarCollapsed ? 100 : 300
                }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="min-h-screen flex flex-col relative"
            >
                <Header
                    showMenuButton={false}
                    onMenuClick={() => setMobileMenuOpen(true)}
                />

                <main className="flex-1 p-8 lg:p-12 max-w-[1600px] w-full mx-auto">
                    {/* Content Entrance Animation */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <Outlet />
                    </motion.div>
                </main>
            </motion.div>

            {/* Mobile Main Content Helper */}
            <div className="lg:hidden">
                <Header
                    showMenuButton={true}
                    onMenuClick={() => setMobileMenuOpen(true)}
                />
                <main className="p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
