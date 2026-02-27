import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import Card from '../components/Card';

export default function NotFound() {
    return (
        <div className="container mx-auto px-4 flex flex-col items-center justify-center min-h-[60vh]">
            <Card className="max-w-md w-full text-center">
                <div className="flex justify-center mb-6">
                    <div className="p-4 bg-orange-100 text-orange-600 rounded-full dark:bg-orange-900/30 dark:text-orange-400">
                        <AlertTriangle size={48} />
                    </div>
                </div>
                <h1 className="text-4xl font-bold mb-4">404</h1>
                <p className="text-slate-600 dark:text-slate-400 mb-8">
                    Halaman yang Anda cari tidak ditemukan atau telah dipindahkan.
                </p>
                <Link
                    to="/"
                    className="inline-flex items-center justify-center px-6 py-3 bg-primary hover:bg-indigo-700 text-white rounded-xl transition-colors font-medium shadow-md shadow-indigo-500/30 w-full"
                >
                    Kembali ke Dashboard
                </Link>
            </Card>
        </div>
    );
}
