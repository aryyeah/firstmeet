import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';

// Latihan
import Latihan1 from './pages/Latihan1';
import Latihan2 from './pages/Latihan2';
import Latihan3 from './pages/Latihan3';
import Latihan4 from './pages/Latihan4';

// Challenges
import Challenge1 from './pages/Challenge1';
import Challenge2 from './pages/Challenge2';
import Challenge3 from './pages/Challenge3';

function AnimatedRoute({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <div className="flex flex-col min-h-screen">
      <Toaster position="top-right" />

      {!isLoginPage && <Navbar />}

      <main className={`flex-grow flex flex-col ${!isLoginPage ? 'pt-24 pb-8' : ''}`}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/login" element={<AnimatedRoute><Login /></AnimatedRoute>} />

            {/* Protected Routes */}
            <Route path="/" element={<ProtectedRoute><AnimatedRoute><Dashboard /></AnimatedRoute></ProtectedRoute>} />

            <Route path="/latihan-1" element={<ProtectedRoute><AnimatedRoute><Latihan1 /></AnimatedRoute></ProtectedRoute>} />
            <Route path="/latihan-2" element={<ProtectedRoute><AnimatedRoute><Latihan2 /></AnimatedRoute></ProtectedRoute>} />
            <Route path="/latihan-3" element={<ProtectedRoute><AnimatedRoute><Latihan3 /></AnimatedRoute></ProtectedRoute>} />
            <Route path="/latihan-4" element={<ProtectedRoute><AnimatedRoute><Latihan4 /></AnimatedRoute></ProtectedRoute>} />

            <Route path="/challenge-1" element={<ProtectedRoute><AnimatedRoute><Challenge1 /></AnimatedRoute></ProtectedRoute>} />
            <Route path="/challenge-2" element={<ProtectedRoute><AnimatedRoute><Challenge2 /></AnimatedRoute></ProtectedRoute>} />
            <Route path="/challenge-3" element={<ProtectedRoute><AnimatedRoute><Challenge3 /></AnimatedRoute></ProtectedRoute>} />

            {/* 404 Route */}
            <Route path="*" element={<AnimatedRoute><NotFound /></AnimatedRoute>} />
          </Routes>
        </AnimatePresence>
      </main>

      {!isLoginPage && <Footer />}
    </div>
  );
}
