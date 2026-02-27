import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send } from 'lucide-react';
import Card from '../components/Card';

export default function Latihan1() {
    const [name, setName] = useState('');
    const [greeting, setGreeting] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            setGreeting(`Halo, ${name}! Selamat belajar React JS.`);
            setName('');
        }
    };

    return (
        <div className="container mx-auto px-4 max-w-2xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Latihan 1: Form Interaktif</h1>
                <p className="text-slate-600 dark:text-slate-400">Input nama dan tampilkan salam dengan animasi modern.</p>
            </div>

            <Card>
                <form onSubmit={handleSubmit} className="mb-6">
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Masukkan Nama Anda
                    </label>
                    <div className="flex gap-3">
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Contoh: John Doe"
                            className="flex-grow px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            required
                        />
                        <button
                            type="submit"
                            className="bg-primary hover:bg-indigo-700 active:scale-95 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-md shadow-indigo-500/20 flex items-center gap-2"
                        >
                            <span>Sapa</span>
                            <Send size={16} />
                        </button>
                    </div>
                </form>

                {/* Output result */}
                <div className="min-h-[100px] flex flex-col justify-end">
                    <AnimatePresence mode="wait">
                        {greeting && (
                            <motion.div
                                key={greeting}
                                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4, type: 'spring' }}
                                className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 p-4 rounded-xl flex items-start gap-4"
                            >
                                <div className="p-2 bg-emerald-100 dark:bg-emerald-800/50 rounded-lg shrink-0 mt-0.5">
                                    <MessageSquare size={20} className="text-emerald-600 dark:text-emerald-400" />
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-1">Pesan untuk Anda:</h4>
                                    <p className="text-emerald-700 dark:text-emerald-400">{greeting}</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </Card>
        </div>
    );
}
