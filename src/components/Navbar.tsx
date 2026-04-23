import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginWithGoogle, logout } from '../lib/firebase';
import { Zap, Lightbulb, LogIn, LogOut, User, LayoutDashboard, Bell, Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const { user, profile } = useAuth() as any;
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogin = async () => {
    try {
      if (!user) {
        await loginWithGoogle();
      }
      if (!profile) {
        navigate('/');
      } else {
        navigate(profile.role === 'teacher' ? '/dashboard/teacher' : '/dashboard/student');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const navLinks = [
    { to: '/chat', label: 'Community' },
    { to: '/live', label: 'Live', isLive: true },
  ];

  return (
    <nav className="sticky top-0 z-[100] glass border-b border-white/50 shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-4 group">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="relative bg-slate-900 p-3 rounded-2xl shadow-xl shadow-slate-200 overflow-hidden"
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut" 
                }}
                className="absolute inset-0 bg-blue-500/20 blur-xl"
              />
              <div className="relative flex items-center justify-center w-8 h-8">
                <Zap className="w-8 h-8 text-blue-400 fill-blue-500/20" />
                <motion.div
                  animate={{ 
                    rotate: [0, 15, -15, 0],
                    filter: ["drop-shadow(0 0 2px #facc15)", "drop-shadow(0 0 8px #facc15)", "drop-shadow(0 0 2px #facc15)"]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "easeInOut" 
                  }}
                  className="absolute flex items-center justify-center"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400 drop-shadow-lg" />
                </motion.div>
              </div>
            </motion.div>
            <span id="logo-text" className="text-2xl font-black tracking-tighter text-slate-900 group-hover:text-brand-blue transition-colors font-display">
              AskSpark
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-12">
            {navLinks.map(link => (
               <Link 
                key={link.to} 
                to={link.to} 
                className="text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-[0.2em] flex items-center gap-2"
               >
                 {link.isLive && <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />}
                 {link.label}
               </Link>
            ))}
            {user && (
               <Link 
                to={profile?.role === 'teacher' ? '/dashboard/teacher' : '/dashboard/student'} 
                className="group flex items-center gap-2 text-xs font-black text-slate-900 uppercase tracking-widest bg-slate-50 px-5 py-2.5 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all"
               >
                 <LayoutDashboard className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" /> Dashboard
               </Link>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-slate-50 border border-slate-100 rounded-2xl px-4 py-2 gap-3 mr-2 focus-within:ring-2 ring-blue-500/20 transition-all">
                <Search className="w-4 h-4 text-slate-400" />
                <input placeholder="Search..." className="bg-transparent border-none outline-none text-xs font-bold text-slate-600 w-32" />
            </div>

            {user ? (
              <div className="flex items-center gap-2">
                <button className="relative hidden sm:block p-3 rounded-2xl hover:bg-slate-50 text-slate-400 hover:text-slate-900 transition-all group">
                   <Bell className="w-5 h-5" />
                   <span className="absolute top-3 right-3 w-2 h-2 bg-blue-600 rounded-full border-2 border-white group-hover:scale-110 transition-transform" />
                </button>
                <Link to="/profile" className="p-3 rounded-2xl hover:bg-slate-50 text-slate-400 hover:text-slate-900 transition-all group overflow-hidden">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="p" className="w-6 h-6 rounded-lg object-cover group-hover:scale-110 transition-transform" />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                </Link>
                <div className="hidden sm:block w-px h-8 bg-slate-100 mx-2" />
                <button 
                  onClick={logout}
                  className="hidden sm:block bg-slate-100 text-slate-400 p-3 rounded-2xl hover:bg-red-50 hover:text-red-500 transition-all"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={handleLogin}
                className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-black text-sm hover:bg-blue-600 transition-all shadow-2xl shadow-slate-200 active:scale-95 uppercase tracking-widest"
              >
                Sign In
              </button>
            )}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-3 rounded-2xl bg-slate-50 text-slate-600 hover:bg-slate-100 transition-all"
            >
               {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-8 space-y-6">
              {navLinks.map(link => (
                <Link 
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-lg font-black text-slate-900 uppercase tracking-widest hover:text-blue-600 transition-colors"
                >
                  {link.label} {link.isLive && '🔴'}
                </Link>
              ))}
              {user && (
                <Link 
                  to={profile?.role === 'teacher' ? '/dashboard/teacher' : '/dashboard/student'} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-lg font-black text-blue-600 uppercase tracking-widest"
                >
                  <LayoutDashboard className="w-5 h-5" /> Dashboard
                </Link>
              )}
              {user && (
                <button 
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 text-lg font-black text-red-500 uppercase tracking-widest"
                >
                  <LogOut className="w-5 h-5" /> Sign Out
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
