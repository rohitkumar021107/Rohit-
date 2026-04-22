import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginWithGoogle, logout } from '../lib/firebase';
import { Sparkles, LogIn, LogOut, User, LayoutDashboard, Bell, Search, Menu } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  const { user, profile } = useAuth() as any;
  const navigate = useNavigate();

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

  return (
    <nav className="sticky top-0 z-[100] bg-white/70 backdrop-blur-2xl border-b border-slate-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-4 group">
            <motion.div 
              whileHover={{ rotate: 180 }}
              className="bg-slate-900 p-2.5 rounded-2xl shadow-2xl shadow-slate-200"
            >
              <Sparkles className="w-5 h-5 text-white" />
            </motion.div>
            <span id="logo-text" className="text-2xl font-black tracking-tighter text-slate-900 group-hover:text-blue-600 transition-colors">
              AskSpark
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-12">
            <Link to="/chat" className="text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-[0.2em]">Community</Link>
            <Link to="/live" className="text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-[0.2em] flex items-center gap-2">
               <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" /> Live
            </Link>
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
                <button className="relative p-3 rounded-2xl hover:bg-slate-50 text-slate-400 hover:text-slate-900 transition-all group">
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
                <div className="w-px h-8 bg-slate-100 mx-2" />
                <button 
                  onClick={logout}
                  className="bg-slate-100 text-slate-400 p-3 rounded-2xl hover:bg-red-50 hover:text-red-500 transition-all"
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
            <button className="lg:hidden p-3 rounded-2xl bg-slate-50 text-slate-600">
               <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
