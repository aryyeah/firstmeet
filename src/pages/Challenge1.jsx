import { useState } from 'react';
import { Calculator as CalcIcon, RefreshCw, Equal } from 'lucide-react';
import Card from '../components/Card';
import { toast } from 'react-hot-toast';

export default function Challenge1() {
    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [operator, setOperator] = useState('+');
    const [result, setResult] = useState(null);
    const [errorObj, setErrorObj] = useState('');

    const calculate = () => {
        setErrorObj('');
        if (num1 === '' || num2 === '') {
            toast.error('Mohon isi kedua angka!');
            setErrorObj('Input kosong');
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
                    toast.error('Error: Tidak bisa membagi dengan nol!');
                    setErrorObj('Math Error (Div/0)');
                    setResult(null);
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
        setErrorObj('');
    };

    return (
        <div className="container mx-auto px-4 max-w-2xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Challenge 1: Kalkulator Lanjut</h1>
                <p className="text-slate-600 dark:text-slate-400">Kalkulator dengan state management modern dan penanganan error komprehensif.</p>
            </div>

            <Card>
                {/* Visual Display Kalkulator */}
                <div className="bg-slate-900 text-white p-6 rounded-2xl mb-6 shadow-inner font-mono relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/50 to-transparent"></div>
                    <div className="relative z-10 text-right">
                        <div className="text-slate-400 text-sm h-5 mb-1">
                            {errorObj ? 'Error State' : (num1 && num2 ? `${num1} ${operator} ${num2} =` : 'Ready')}
                        </div>
                        <div className={`text-4xl font-bold tracking-wider ${errorObj ? 'text-red-400' : 'text-emerald-400'}`}>
                            {errorObj ? errorObj : (result !== null ? result : '0')}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Angka 1</label>
                        <input type="number" value={num1} onChange={(e) => setNum1(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="0" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Operator</label>
                        <select value={operator} onChange={(e) => setOperator(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary">
                            <option value="+">Tambah (+)</option>
                            <option value="-">Kurang (-)</option>
                            <option value="*">Kali (×)</option>
                            <option value="/">Bagi (÷)</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Angka 2</label>
                        <input type="number" value={num2} onChange={(e) => setNum2(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="0" />
                    </div>
                </div>

                <div className="flex gap-4">
                    <button onClick={calculate} className="flex-1 bg-amber-500 hover:bg-amber-600 active:scale-95 text-white px-4 py-4 rounded-xl font-bold transition-all shadow-lg flex justify-center items-center gap-2 text-lg">
                        <Equal size={24} /> Hitung
                    </button>
                    <button onClick={reset} className="px-5 py-4 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600 active:scale-95 transition-all flex justify-center items-center shadow-sm">
                        <RefreshCw size={24} />
                    </button>
                </div>
            </Card>
        </div>
    );
}
