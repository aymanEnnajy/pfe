import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Briefcase, ArrowRight, Loader2, ShieldCheck, Zap, Globe } from 'lucide-react';
import { useAuth } from '../../contexts';

// Refined Input Component for Premium Look
function PremiumInput({ label, icon: Icon, ...props }: any) {
    return (
        <div className="space-y-2 group">
            <label className="text-sm font-bold text-slate-500 dark:text-dark-muted group-focus-within:text-primary-500 transition-colors px-1">
                {label}
            </label>
            <div className="relative">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                    <Icon size={20} />
                </div>
                <input
                    {...props}
                    className="input-premium pl-14"
                />
            </div>
        </div>
    );
}

export function LoginPage() {
    const navigate = useNavigate();
    const { login, isLoading } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError('Email ou mot de passe incorrect');
        }
    };

    return (
        <div className="min-h-screen w-full relative overflow-hidden flex items-center justify-center p-4 md:p-8">
            {/* Dynamic Background */}
            <div className="mesh-gradient" />

            {/* Decorative Glows */}
            <div className="glow-blur glow-primary top-[10%] left-[10%] animate-pulse-glow" />
            <div className="glow-blur glow-accent bottom-[10%] right-[10%] animate-pulse-glow" style={{ animationDelay: '2s' }} />

            <main className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 lg:gap-0 items-stretch bg-white/40 dark:bg-black/20 backdrop-blur-3xl rounded-[3rem] border border-white/20 shadow-2xl overflow-hidden animate-reveal">

                {/* Left Side: Brand & Visuals */}
                <section className="relative p-12 lg:p-20 flex flex-col justify-between overflow-hidden bg-slate-900 text-white">
                    {/* Animated Background Particles (CSS only) */}
                    <div className="absolute inset-0 opacity-20">
                        {[...Array(20)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute bg-white rounded-full"
                                style={{
                                    width: Math.random() * 4 + 2 + 'px',
                                    height: Math.random() * 4 + 2 + 'px',
                                    left: Math.random() * 100 + '%',
                                    top: Math.random() * 100 + '%',
                                }}
                                animate={{
                                    y: [0, -100, 0],
                                    opacity: [0, 1, 0],
                                }}
                                transition={{
                                    duration: Math.random() * 5 + 5,
                                    repeat: Infinity,
                                    delay: Math.random() * 5,
                                }}
                            />
                        ))}
                    </div>

                    <div className="relative z-10">
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="flex items-center gap-4"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-lg group">
                                <Briefcase className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-black display-text tracking-tight">JOB IN TECH</h1>
                                <p className="text-primary-400 font-bold tracking-widest text-xs uppercase">Intelligent BPMS</p>
                            </div>
                        </motion.div>
                    </div>

                    <div className="relative z-10 space-y-8 my-12">
                        <motion.h2
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-5xl xl:text-6xl font-black leading-[1.1] display-text"
                        >
                            L'avenir du <span className="text-primary-400">Management</span> est ici.
                        </motion.h2>

                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-lg text-slate-400 max-w-md leading-relaxed"
                        >
                            Propulsez votre organisation avec une orchestration de processus pilotée par l'intelligence artificielle.
                        </motion.p>

                        <ul className="space-y-4">
                            {[
                                { icon: Zap, text: 'Workflows Auto-optimisés' },
                                { icon: ShieldCheck, text: 'Gouvernance Multi-tenant' },
                                { icon: Globe, text: "Interface État de l'Art" },
                            ].map((item, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.4 + i * 0.1 }}
                                    className="flex items-center gap-4 text-slate-300 font-medium"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                                        <item.icon size={20} className="text-primary-400" />
                                    </div>
                                    {item.text}
                                </motion.li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative z-10 flex items-center gap-6">
                        <div className="flex -space-x-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                                    {i === 4 ? '+50' : `U${i}`}
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-slate-500 font-medium">
                            Rejoignez +2,000 entreprises innovantes.
                        </p>
                    </div>
                </section>

                {/* Right Side: Login Form */}
                <section className="p-12 lg:p-20 flex flex-col justify-center items-center bg-white dark:bg-dark-bg/80 relative">
                    <div className="w-full max-w-sm space-y-10">
                        <div className="text-center space-y-3">
                            <h3 className="text-4xl font-black display-text text-slate-900 dark:text-white">Connexion</h3>
                            <p className="text-slate-500 dark:text-dark-muted font-medium">
                                Ravi de vous revoir ! Entrez vos accès.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <AnimatePresence>
                                {error && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="p-4 rounded-2xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 text-sm font-bold text-center"
                                    >
                                        {error}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="space-y-4">
                                <PremiumInput
                                    label="Email professionnel"
                                    type="email"
                                    placeholder="name@company.com"
                                    icon={Mail}
                                    value={email}
                                    onChange={(e: any) => setEmail(e.target.value)}
                                    required
                                />

                                <PremiumInput
                                    label="Mot de passe"
                                    type="password"
                                    placeholder="••••••••"
                                    icon={Lock}
                                    value={password}
                                    onChange={(e: any) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="flex items-center justify-between text-sm font-bold">
                                <label className="flex items-center gap-2 cursor-pointer group">
                                    <div className="relative">
                                        <input type="checkbox" className="peer sr-only" />
                                        <div className="w-5 h-5 rounded-md border-2 border-slate-200 dark:border-white/10 peer-checked:bg-primary-500 peer-checked:border-primary-500 transition-all" />
                                    </div>
                                    <span className="text-slate-500 group-hover:text-slate-700 dark:text-dark-muted dark:group-hover:text-slate-300">Rester connecté</span>
                                </label>
                                <Link to="#" className="text-primary-500 hover:text-primary-600 translate-y-0 hover:-translate-y-1 transition-transform inline-block">
                                    Perdu ?
                                </Link>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full btn-premium btn-premium-primary text-lg"
                            >
                                {isLoading ? (
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                ) : (
                                    <>
                                        Accéder au Dashboard
                                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="relative py-4">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100 dark:border-white/5"></div></div>
                            <div className="relative flex justify-center text-xs uppercase font-black text-slate-400 bg-white dark:bg-dark-bg px-4">Ou continuer avec</div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button className="btn-premium btn-premium-ghost py-2 text-sm">
                                Google
                            </button>
                            <button className="btn-premium btn-premium-ghost py-2 text-sm">
                                Microsoft
                            </button>
                        </div>

                        <p className="text-center text-slate-500 dark:text-dark-muted font-medium pt-4">
                            Nouveau ici ? <Link to="#" className="text-primary-500 font-black hover:underline underline-offset-4">Créer un compte</Link>
                        </p>
                    </div>
                </section>
            </main>

            {/* Demo helper */}
            <div className="fixed bottom-6 right-6 z-50">
                <div className="premium-card p-4 glass-v2 max-w-xs animate-float border-primary-500/30">
                    <p className="text-[10px] font-black uppercase tracking-widest text-primary-500 mb-2">Accès Démo Rapide</p>
                    <div className="space-y-1 text-sm font-medium">
                        <p className="text-slate-600 dark:text-slate-400"><span className="font-black text-primary-500">Log:</span> admin@jobintech.com</p>
                        <p className="text-slate-600 dark:text-slate-400"><span className="font-black text-primary-500">Pass:</span> admin123</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
