import { useState } from 'react';
import { ShieldCheck, ShieldAlert, User, Lock, KeyRound } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../components/Card';

export default function Challenge2() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loginStatus, setLoginStatus] = useState(null);

    const handleSimulateLogin = (e) => {
        e.preventDefault();
        if (username === 'admin' && password === '12345') {
            setLoginStatus('success');
        } else {
            setLoginStatus('error');
        }
    };

    return (
        <div className="container mx-auto px-4 max-w-2xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Challenge 2: Sistem Login</h1>
                <p className="text-slate-600 dark:text-slate-400">Simulasi form login mandiri dengan validasi kredensial (admin / 12345).</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Form Column */}
                <Card className="md:col-span-1 shadow-lg border border-slate-200/60 dark:border-slate-700/60">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 rounded-lg">
                            <KeyRound size={20} />
                        </div>
                        <h2 className="text-xl font-semibold">Simulasi Akses</h2>
                    </div>

                    <form onSubmit={handleSimulateLogin} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Username</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User size={16} className="text-slate-400" />
                                </div>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 focus:ring-2 focus:ring-rose-500"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock size={16} className="text-slate-400" />
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 focus:ring-2 focus:ring-rose-500"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-rose-500 hover:bg-rose-600 active:scale-95 text-white py-2.5 rounded-lg font-medium transition-all shadow-md shadow-rose-500/20"
                        >
                            Coba Login
                        </button>
                    </form>
                </Card>

                {/* Status Column */}
                <div className="md:col-span-1 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        {loginStatus === null ? (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-center text-slate-400 dark:text-slate-500 animate-pulse flex flex-col items-center"
                            >
                                <ShieldCheck size={48} className="mb-2 opacity-30" />
                                <p>Menunggu input login...</p>
                            </motion.div>
                        ) : loginStatus === 'success' ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="w-full h-full bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-inner"
                            >
                                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-800/50 rounded-full flex items-center justify-center mb-4">
                                    <ShieldCheck size={32} className="text-emerald-500 dark:text-emerald-400" />
                                </div>
                                <h3 className="text-xl font-bold text-emerald-700 dark:text-emerald-300 mb-2">Login Berhasil!</h3>
                                <p className="text-emerald-600 dark:text-emerald-400/80 text-sm">Kredensial yang Anda masukkan cocok dengan sistem.</p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="error"
                                initial={{ opacity: 0, x: [0, -10, 10, -10, 10, 0] }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.4 }}
                                className="w-full h-full bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-inner"
                            >
                                <div className="w-16 h-16 bg-red-100 dark:bg-red-800/50 rounded-full flex items-center justify-center mb-4">
                                    <ShieldAlert size={32} className="text-red-500 dark:text-red-400" />
                                </div>
                                <h3 className="text-xl font-bold text-red-700 dark:text-red-300 mb-2">Login Gagal</h3>
                                <p className="text-red-600 dark:text-red-400/80 text-sm">Username atau password salah. Silakan periksa kembali.</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
