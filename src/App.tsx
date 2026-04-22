import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';

// Lazy Loaded Pages
const Landing = lazy(() => import('./pages/Landing'));
const StudentDashboard = lazy(() => import('./pages/StudentDashboard'));
const TeacherDashboard = lazy(() => import('./pages/TeacherDashboard'));
const AskDoubt = lazy(() => import('./pages/AskDoubt'));
const DoubtDetail = lazy(() => import('./pages/DoubtDetail'));
const Profile = lazy(() => import('./pages/Profile'));
const Chat = lazy(() => import('./pages/Chat'));
const LiveClass = lazy(() => import('./pages/LiveClass'));

// Components
import Navbar from './components/Navbar';
import { Loader2 } from 'lucide-react';

const PageLoader = () => (
  <div className="flex flex-col items-center justify-center h-[calc(100vh-80px)] space-y-4">
    <div className="relative">
      <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
      <div className="absolute inset-0 bg-blue-400 blur-xl opacity-20 animate-pulse" />
    </div>
    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Igniting Spark...</p>
  </div>
);

const ProtectedRoute = ({ children, role }: { children: React.ReactNode, role?: 'student' | 'teacher' }) => {
  const { user, profile, loading } = useAuth();

  if (loading) return <PageLoader />;
  if (!user) return <Navigate to="/" />;
  if (role && profile?.role !== role) return <Navigate to="/" />;

  return <>{children}</>;
};

function AppRoutes() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <Suspense fallback={<PageLoader />}>
              <Routes location={location}>
                <Route path="/" element={<Landing />} />
                
                <Route path="/dashboard/student" element={
                  <ProtectedRoute role="student">
                    <StudentDashboard />
                  </ProtectedRoute>
                } />
                
                <Route path="/dashboard/teacher" element={
                  <ProtectedRoute role="teacher">
                    <TeacherDashboard />
                  </ProtectedRoute>
                } />

                <Route path="/ask" element={
                  <ProtectedRoute>
                    <AskDoubt />
                  </ProtectedRoute>
                } />

                <Route path="/doubt/:id" element={
                  <ProtectedRoute>
                    <DoubtDetail />
                  </ProtectedRoute>
                } />

                <Route path="/profile" element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                } />
                
                <Route path="/profile/:role" element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                } />

                <Route path="/chat" element={
                  <ProtectedRoute>
                    <Chat />
                  </ProtectedRoute>
                } />

                <Route path="/live" element={
                  <ProtectedRoute>
                    <LiveClass />
                  </ProtectedRoute>
                } />

                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}
