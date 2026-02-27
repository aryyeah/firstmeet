import { useState, useEffect } from 'react';
import { Target, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../components/Card';

export default function Challenge3() {
    const [targetNumber, setTargetNumber] = useState(0);
    const [guess, setGuess] = useState('');
    const [message, setMessage] = useState('');
    const [attempts, setAttempts] = useState(0);
    const [isWon, setIsWon] = useState(false);

    // Initialize random number on mount
    useEffect(() => {
        generateNewTarget();
    }, []);

    const generateNewTarget = () => {
        setTargetNumber(Math.floor(Math.random() * 10) + 1);
        setGuess('');
        setMessage('');
        setAttempts(0);
        setIsWon(false);
    };

    const handleGuess = (e) => {
        e.preventDefault();
        if (!guess) return;

        const num = parseInt(guess);
        if (num < 1 || num > 10) {
            setMessage('Tebakan harus antara 1-10!');
            return;
        }

        setAttempts((prev) => prev + 1);

        if (num === targetNumber) {
            setMessage('Tebakan Anda benar!');
            setIsWon(true);
        } else {
            setMessage(`Tebakan Anda salah! ${num < targetNumber ? 'Terlalu kecil.' : 'Terlalu besar.'}`);
        }

        setGuess('');
    };

    return (
        <div className="container mx-auto px-4 max-w-lg">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Challenge 3: Tebak Angka</h1>
                <p className="text-slate-600 dark:text-slate-400">Game sederhana menebak angka 1-10.</p>
            </div>

            <Card className="text-center relative overflow-hidden">
                {/* Confetti background if won */}
                {isWon && (
                    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-200/40 via-transparent to-transparent"></div>
                )}

                <div className="flex justify-center mb-6 relative z-10">
                    <div className={`p-4 rounded-full ${isWon ? 'bg-yellow-100 text-yellow-500 dark:bg-yellow-900/30 dark:text-yellow-400 animate-bounce' : 'bg-cyan-100 text-cyan-500 dark:bg-cyan-900/30 dark:text-cyan-400'}`}>
                        {isWon ? <Trophy size={48} /> : <Target size={48} />}
                    </div>
                </div>

                <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white relative z-10">
                    {isWon ? 'Selamat! Anda Menang!' : 'Aku memikirkan angka 1 - 10'}
                </h2>

                {!isWon ? (
                    <form onSubmit={handleGuess} className="mb-6 relative z-10">
                        <div className="flex gap-2">
                            <input
                                type="number"
                                min="1"
                                max="10"
                                value={guess}
                                onChange={(e) => setGuess(e.target.value)}
                                placeholder="Tebakan Anda"
                                className="flex-grow text-center text-lg px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 focus:ring-4 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all font-bold"
                                disabled={isWon}
                            />
                            <button
                                type="submit"
                                className="bg-cyan-500 hover:bg-cyan-600 active:scale-95 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md shadow-cyan-500/30"
                            >
                                Tebak
                            </button>
                        </div>
                    </form>
                ) : null}

                <div className="min-h-[60px] flex items-center justify-center relative z-10">
                    <AnimatePresence mode="wait">
                        {message && (
                            <motion.div
                                key={message}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${isWon
                                        ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400'
                                        : message.includes('salah')
                                            ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'
                                            : 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400'
                                    }`}
                            >
                                {isWon ? <Trophy size={16} /> : message.includes('salah') ? <XCircle size={16} /> : <Target size={16} />}
                                {message}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between relative z-10">
                    <div className="text-sm font-medium text-slate-500 dark:text-slate-400 text-left">
                        Jumlah Percobaan: <span className="text-xl font-bold text-slate-800 dark:text-white px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md inline-block min-w-[2rem] text-center">{attempts}</span>
                    </div>
                    <button
                        onClick={generateNewTarget}
                        className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-cyan-500 dark:text-slate-400 dark:hover:text-cyan-400 transition-colors bg-slate-50 hover:bg-cyan-50 dark:bg-slate-800 dark:hover:bg-cyan-900/20 px-3 py-2 rounded-lg"
                    >
                        <RotateCcw size={16} /> Reset Game
                    </button>
                </div>
            </Card>
        </div>
    );
}
