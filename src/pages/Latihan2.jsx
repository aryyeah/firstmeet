import { useState } from 'react';
import { Calculator as CalcIcon, RefreshCw, Equal } from 'lucide-react';
import Card from '../components/Card';
import { toast } from 'react-hot-toast';

export default function Latihan2() {
    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [operator, setOperator] = useState('+');
    const [result, setResult] = useState(null);

    const calculate = () => {
        if (num1 === '' || num2 === '') {
            toast.error('Mohon isi kedua angka!');
            return;
        }

        const n1 = parseFloat(num1);
        const n2 = parseFloat(num2);
        let res = 0;

        switch (operator) {
            case '+': res = n1 + n2; break;
            case '-': res = n1 - n2; break;
            case '*': res = n1 * n2; break;
            case '/':
                if (n2 === 0) {
                    toast.error('Tidak bisa membagi dengan nol!');
                    return;
                }
                res = n1 / n2;
                break;
            default: return;
        }

        setResult(res);
    };

    const reset = () => {
        setNum1('');
        setNum2('');
        setOperator('+');
        setResult(null);
    };

    return (
        <div className="container mx-auto px-4 max-w-2xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Latihan 2: Kalkulator</h1>
                <p className="text-slate-600 dark:text-slate-400">Program kalkulator sederhana dengan operasi dasar.</p>
            </div>

            <Card>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {/* Angka 1 */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Angka 1</label>
                        <input
                            type="number"
                            value={num1}
                            onChange={(e) => setNum1(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    {/* Operator */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Operator</label>
                        <select
                            value={operator}
                            onChange={(e) => setOperator(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                            <option value="+">Tambah (+)</option>
                            <option value="-">Kurang (-)</option>
                            <option value="*">Kali (×)</option>
                            <option value="/">Bagi (÷)</option>
                        </select>
                    </div>

                    {/* Angka 2 */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Angka 2</label>
                        <input
                            type="number"
                            value={num2}
                            onChange={(e) => setNum2(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                </div>

                <div className="flex gap-4 mb-8">
                    <button
                        onClick={calculate}
                        className="flex-1 bg-primary hover:bg-indigo-700 text-white px-4 py-3 rounded-xl font-medium transition-colors shadow-md shadow-indigo-500/20 flex justify-center items-center gap-2"
                    >
                        <Equal size={18} /> Hitung
                    </button>
                    <button
                        onClick={reset}
                        className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex justify-center items-center"
                        title="Reset"
                    >
                        <RefreshCw size={18} />
                    </button>
                </div>

                {/* Result UI */}
                <div className={`p-6 rounded-2xl border-2 transition-all duration-300 flex items-center justify-between ${result !== null ? 'border-primary bg-indigo-50 dark:bg-indigo-900/20' : 'border-dashed border-slate-200 dark:border-slate-700'}`}>
                    <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
                        <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm">
                            <CalcIcon size={24} className={result !== null ? 'text-primary' : 'text-slate-400'} />
                        </div>
                        <span className="font-medium">Hasil Perhitungan:</span>
                    </div>
                    <div className="text-3xl font-bold text-slate-800 dark:text-white">
                        {result !== null ? result : '-'}
                    </div>
                </div>
            </Card>
        </div>
    );
}
