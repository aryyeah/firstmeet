import { useState } from 'react';
import { BadgeCheck, XCircle, Search } from 'lucide-react';
import Card from '../components/Card';

export default function Latihan3() {
    const [nilai, setNilai] = useState('');
    const [status, setStatus] = useState(null);

    const periksaNilai = (e) => {
        e.preventDefault();
        if (nilai === '') {
            setStatus(null);
            return;
        }

        const n = parseFloat(nilai);
        if (n >= 75) {
            setStatus('LULUS');
        } else {
            setStatus('TIDAK LULUS');
        }
    };

    return (
        <div className="container mx-auto px-4 max-w-2xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Latihan 3: Percabangan</h1>
                <p className="text-slate-600 dark:text-slate-400">Program penentu status kelulusan (Batas Nilai: 75).</p>
            </div>

            <Card>
                <form onSubmit={periksaNilai} className="mb-8">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Masukkan Nilai Anda
                    </label>
                    <div className="flex gap-3">
                        <input
                            type="number"
                            value={nilai}
                            onChange={(e) => setNilai(e.target.value)}
                            placeholder="Contoh: 80"
                            className="flex-grow px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        />
                        <button
                            type="submit"
                            className="bg-primary hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-md shadow-indigo-500/20 flex items-center gap-2"
                        >
                            <Search size={18} /> Cek Status
                        </button>
                    </div>
                </form>

                {status && (
                    <div className={`p-6 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-500 transform ${status === 'LULUS'
                            ? 'bg-emerald-50 border border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800'
                            : 'bg-red-50 border border-red-200 dark:bg-red-900/20 dark:border-red-800'
                        }`}>
                        <div className="mb-4">
                            {status === 'LULUS' ? (
                                <BadgeCheck size={64} className="text-emerald-500 drop-shadow-sm" />
                            ) : (
                                <XCircle size={64} className="text-red-500 drop-shadow-sm" />
                            )}
                        </div>
                        <h3 className="text-lg font-medium text-slate-500 dark:text-slate-400 mb-1">Status Kelulusan</h3>
                        <p className={`text-4xl font-bold tracking-tight ${status === 'LULUS' ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
                            }`}>
                            {status}
                        </p>
                        {status === 'LULUS' ? (
                            <p className="mt-3 text-emerald-600 dark:text-emerald-500 text-sm">Selamat! Anda telah mencapai batas kelulusan.</p>
                        ) : (
                            <p className="mt-3 text-red-600 dark:text-red-500 text-sm">Tetap semangat! Coba lagi dan tingkatkan belajarmu.</p>
                        )}
                    </div>
                )}
            </Card>
        </div>
    );
}
