import { useState } from 'react';
import { GraduationCap, ArrowRight } from 'lucide-react';
import Card from '../components/Card';

export default function Latihan4() {
    const [nilai, setNilai] = useState('');
    const [gradeInfo, setGradeInfo] = useState(null);

    const getGrade = (n) => {
        if (n > 85) return { grade: 'A', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20', border: 'border-emerald-200 dark:border-emerald-800', desc: 'Sangat Memuaskan' };
        if (n > 75) return { grade: 'B', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-200 dark:border-blue-800', desc: 'Memuaskan' };
        if (n > 65) return { grade: 'C', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-200 dark:border-amber-800', desc: 'Cukup' };
        if (n > 50) return { grade: 'D', color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20', border: 'border-orange-200 dark:border-orange-800', desc: 'Kurang' };
        return { grade: 'E', color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20', border: 'border-red-200 dark:border-red-800', desc: 'Gagal' };
    };

    const handleCekGrade = (e) => {
        e.preventDefault();
        if (nilai === '') {
            setGradeInfo(null);
            return;
        }

        const n = parseFloat(nilai);
        if (n < 0 || n > 100) {
            setGradeInfo({ grade: '?', color: 'text-slate-500', bg: 'bg-slate-100', border: 'border-slate-200', desc: 'Input tidak valid (0-100)' });
            return;
        }

        setGradeInfo(getGrade(n));
    };

    return (
        <div className="container mx-auto px-4 max-w-2xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Latihan 4: Grade Nilai</h1>
                <p className="text-slate-600 dark:text-slate-400">Percabangan majemuk untuk mengonversi nilai angka menjadi huruf.</p>
            </div>

            <Card>
                <form onSubmit={handleCekGrade} className="mb-8">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Masukkan Nilai Angka (0-100)
                    </label>
                    <div className="flex gap-3">
                        <input
                            type="number"
                            value={nilai}
                            onChange={(e) => setNilai(e.target.value)}
                            placeholder="Contoh: 88"
                            className="flex-grow px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        />
                        <button
                            type="submit"
                            className="bg-primary hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-md flex items-center gap-2"
                        >
                            <span>Konversi</span> <ArrowRight size={18} />
                        </button>
                    </div>
                </form>

                {gradeInfo && (
                    <div className={`p-8 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-500 transform border ${gradeInfo.bg} ${gradeInfo.border}`}>
                        <GraduationCap size={48} className={`${gradeInfo.color} mb-4`} />
                        <h3 className="text-lg font-medium text-slate-600 dark:text-slate-300 mb-2">Grade Anda</h3>
                        <div className={`text-6xl font-black mb-2 ${gradeInfo.color}`}>
                            {gradeInfo.grade}
                        </div>
                        <p className={`font-medium text-sm px-4 py-1 rounded-full bg-white/50 dark:bg-slate-800/50 ${gradeInfo.color}`}>
                            {gradeInfo.desc}
                        </p>
                    </div>
                )}
            </Card>

            {/* Legend */}
            <div className="mt-8 grid grid-cols-2 lg:grid-cols-5 gap-2 text-xs text-center">
                <div className="p-2 rounded bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400">&gt; 85 : A</div>
                <div className="p-2 rounded bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400">&gt; 75 : B</div>
                <div className="p-2 rounded bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400">&gt; 65 : C</div>
                <div className="p-2 rounded bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400">&gt; 50 : D</div>
                <div className="p-2 rounded bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400">&le; 50 : E</div>
            </div>
        </div>
    );
}
