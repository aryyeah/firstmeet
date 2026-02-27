import { Link } from 'react-router-dom';
import { BookOpen, Calculator, CheckCircle, GraduationCap, Trophy, LockKeyhole, Target } from 'lucide-react';
import Card from '../components/Card';

export default function Dashboard() {
    const exercises = [
        {
            title: 'Latihan 1',
            description: 'Form Interaktif: Input nama & sapaan animasi.',
            path: '/latihan-1',
            icon: <BookOpen className="text-blue-500" size={24} />,
            color: 'bg-blue-100 dark:bg-blue-500/20'
        },
        {
            title: 'Latihan 2',
            description: 'Kalkulator Sederhana: Operasi dasar matematika.',
            path: '/latihan-2',
            icon: <Calculator className="text-indigo-500" size={24} />,
            color: 'bg-indigo-100 dark:bg-indigo-500/20'
        },
        {
            title: 'Latihan 3',
            description: 'Percabangan: Cek status Lulus / Tidak Lulus.',
            path: '/latihan-3',
            icon: <CheckCircle className="text-emerald-500" size={24} />,
            color: 'bg-emerald-100 dark:bg-emerald-500/20'
        },
        {
            title: 'Latihan 4',
            description: 'Percabangan Majemuk: Konversi nilai angka ke Grade.',
            path: '/latihan-4',
            icon: <GraduationCap className="text-purple-500" size={24} />,
            color: 'bg-purple-100 dark:bg-purple-500/20'
        },
        {
            title: 'Challenge 1',
            description: 'Kalkulator Lanjut: Dengan state & validasi error.',
            path: '/challenge-1',
            icon: <Trophy className="text-amber-500" size={24} />,
            color: 'bg-amber-100 dark:bg-amber-500/20'
        },
        {
            title: 'Challenge 2',
            description: 'Sistem Login: UI modern & error handling.',
            path: '/challenge-2',
            icon: <LockKeyhole className="text-rose-500" size={24} />,
            color: 'bg-rose-100 dark:bg-rose-500/20'
        },
        {
            title: 'Challenge 3',
            description: 'Mini Game: Tebak Angka 1-10.',
            path: '/challenge-3',
            icon: <Target className="text-cyan-500" size={24} />,
            color: 'bg-cyan-100 dark:bg-cyan-500/20'
        },
    ];

    return (
        <div className="container mx-auto px-4 max-w-6xl">
            {/* Welcome Section */}
            <section className="mb-12">
                <Card className="bg-gradient-to-r from-primary to-blue-600 dark:from-indigo-900 dark:to-blue-900 !text-white border-0">
                    <div className="md:w-2/3">
                        <h1 className="text-3xl md:text-4xl font-bold mb-4">Selamat datang!</h1>
                        <p className="text-blue-100 text-lg mb-6 leading-relaxed">
                            Ini adalah platform mini project Arya Adrian Prayudi dari Teknik Informatika. Tugas Programming Language. Pilih latihan atau challenge di bawah untuk melihat implementasi React, Tailwind CSS, dan animasi yang telah saya buat.
                        </p>
                    </div>
                </Card>
            </section>

            {/* Grid Menu */}
            <section>
                <div className="mb-6 flex justify-between items-end">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Daftar Modul</h2>
                        <p className="text-slate-500 dark:text-slate-400">Pilih modul untuk dicoba</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {exercises.map((item, index) => (
                        <Card key={index} className="flex flex-col h-full border border-slate-100 dark:border-slate-700/50">
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-3 rounded-xl ${item.color}`}>
                                    {item.icon}
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-slate-800 dark:text-white">{item.title}</h3>
                            <p className="text-slate-500 dark:text-slate-400 mb-6 flex-grow">{item.description}</p>

                            <Link
                                to={item.path}
                                className="inline-flex justify-center items-center w-full px-4 py-2 mt-auto text-sm font-medium text-primary dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 rounded-lg transition-colors"
                            >
                                Buka Modul
                            </Link>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
}
