import React, { useState } from 'react';
import { 
  Camera, Mic, MicOff, Video, VideoOff, PhoneOff, 
  User, Sparkles, MessageCircle, MoreVertical, 
  Users, Share2, Layout, Settings
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export default function LiveClass() {
  const { profile } = useAuth() as any;
  const navigate = useNavigate();
  const [isCameraOn, setCamera] = useState(true);
  const [isMicOn, setMic] = useState(true);
  const [chatInput, setChatInput] = useState('');

  return (
    <div className="min-h-[calc(100vh-100px)] bg-slate-950 text-white p-4 md:p-10 flex flex-col font-sans">
      <div className="max-w-[1600px] mx-auto w-full flex-1 flex flex-col lg:flex-row gap-10">
        
        {/* Stage Area */}
        <div className="flex-1 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative flex-1 bg-slate-900 rounded-[4rem] overflow-hidden border border-slate-800 shadow-[0_0_100px_rgba(0,0,0,0.5)] group"
          >
             {/* Main Speaker Placeholder */}
             <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/20">
                <div className="text-center relative">
                  <div className="relative inline-block mb-8">
                    <div className="w-44 h-44 bg-slate-800 rounded-[3rem] shadow-2xl flex items-center justify-center border-4 border-slate-700/50 relative overflow-hidden">
                      <User className="w-24 h-24 text-slate-400" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-blue-600 p-3 rounded-2xl shadow-xl shadow-blue-500/20">
                       <Zap className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <h2 className="text-3xl font-black text-white tracking-tighter mb-2">
                    Professor {profile?.role === 'teacher' ? profile.name : 'V. Sharma'}
                  </h2>
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-blue-400 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" /> Sharing Intuition
                    </span>
                  </div>
                </div>
             </div>

             {/* UI Overlays */}
             <div className="absolute top-10 left-10 flex items-center gap-4">
               <div className="bg-red-600 px-5 py-2 rounded-2xl text-[10px] font-black tracking-widest uppercase flex items-center gap-2 shadow-2xl shadow-red-900/40">
                 <div className="w-2 h-2 bg-white rounded-full animate-ping" /> Live
               </div>
               <div className="bg-slate-900/40 backdrop-blur-3xl px-5 py-2 rounded-2xl text-[10px] font-black border border-white/10 uppercase tracking-widest text-slate-300">
                 01:42:15
               </div>
             </div>

             {/* Self View Floating */}
             <motion.div 
              drag
              dragConstraints={{ left: -500, right: 0, top: 0, bottom: 400 }}
              className="absolute bottom-10 right-10 w-64 h-40 bg-slate-800 rounded-[2.5rem] border-4 border-white/10 shadow-2xl overflow-hidden hidden md:block cursor-move"
             >
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-slate-800 to-slate-700">
                   <User className="w-10 h-10 text-slate-500" />
                </div>
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/5">
                   You (Preview)
                </div>
             </motion.div>
          </motion.div>

          {/* Controls Bar */}
          <div className="h-28 bg-slate-900/60 backdrop-blur-3xl rounded-[3rem] border border-white/5 flex items-center justify-between px-10">
            <div className="flex items-center gap-4">
               <button className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                  <Layout className="w-6 h-6 text-slate-400" />
               </button>
               <button className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                  <Users className="w-6 h-6 text-slate-400" />
               </button>
            </div>

            <div className="flex items-center gap-6">
              <ControlBtn 
                icon={isMicOn ? Mic : MicOff} 
                active={isMicOn} 
                onClick={() => setMic(!isMicOn)}
                danger={!isMicOn}
              />
              <ControlBtn 
                icon={isCameraOn ? Video : VideoOff} 
                active={isCameraOn} 
                onClick={() => setCamera(!isCameraOn)}
                danger={!isCameraOn}
              />
              <button 
                onClick={() => navigate(-1)}
                className="bg-red-600 hover:bg-red-500 hover:scale-105 text-white w-18 h-18 rounded-3xl flex items-center justify-center transition-all shadow-[0_0_30px_rgba(220,38,38,0.3)] active:scale-95"
              >
                <PhoneOff className="w-8 h-8" />
              </button>
              <button className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                  <Share2 className="w-6 h-6 text-slate-400" />
              </button>
              <button className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                  <Settings className="w-6 h-6 text-slate-400" />
               </button>
            </div>

             <div className="hidden md:flex items-center gap-2">
               <div className="flex gap-2 mr-4">
                  {['❤️', '👏', '🔥', '💡'].map(emoji => (
                    <button 
                      key={emoji}
                      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-lg hover:-translate-y-1"
                      onClick={() => {
                        // Logic to show floating emoji would go here
                      }}
                    >
                      {emoji}
                    </button>
                  ))}
               </div>
               <button className="bg-indigo-600 hover:bg-indigo-500 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all">
                  ✋ Raise Hand
               </button>
               <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-400 ml-4">
                  <Sparkles className="w-5 h-5" />
               </div>
               <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Enhanced Mode</div>
            </div>
          </div>
        </div>

        {/* Sidebar / Chat & Participants */}
        <div className="w-full lg:w-96 flex flex-col gap-6">
           <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-900 rounded-[4rem] p-10 border border-slate-800 flex-1 flex flex-col shadow-2xl"
           >
              <div className="flex items-center justify-between mb-10">
                 <h3 className="font-black text-slate-300 flex items-center gap-3 uppercase tracking-widest text-xs">
                   <MessageCircle className="w-5 h-5 text-indigo-500" /> Live Discussion
                 </h3>
                 <div className="bg-slate-800/80 px-4 py-1.5 rounded-full text-[10px] font-black text-slate-400 flex items-center gap-2 border border-white/5">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                    248 ACTIVE
                 </div>
              </div>
              
              <div className="flex-1 space-y-6 overflow-y-auto mb-8 scrollbar-hide">
                 {[
                   { user: 'Rohit K.', msg: 'How does the frequency affect the displacement?', time: '14:20', role: 'student' },
                   { user: 'Sarah J.', msg: 'This simulation is super helpful for understanding waves.', time: '14:22', role: 'student' },
                   { user: 'Admin', msg: 'Reference material shared in the study portal.', time: '14:25', role: 'expert' },
                   { user: 'P. Rohit', msg: 'Can we assume the surface is frictionless?', time: '14:28', role: 'student' },
                 ].map((c, i) => (
                   <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i} 
                    className="group"
                   >
                      <div className="flex items-center justify-between mb-2">
                        <div className={`text-[10px] font-black uppercase tracking-widest ${c.role === 'expert' ? 'text-indigo-400' : 'text-slate-500'}`}>
                          {c.user} {c.role === 'expert' && '✨'}
                        </div>
                        <div className="text-[10px] text-slate-600 font-bold group-hover:block hidden">{c.time}</div>
                      </div>
                      <div className={`bg-slate-800/40 p-5 rounded-[1.5rem] text-sm text-slate-300 leading-relaxed border border-white/5 group-hover:bg-slate-800 transition-colors ${c.role === 'expert' ? 'border-indigo-500/20 bg-indigo-500/5' : ''}`}>
                        {c.msg}
                      </div>
                   </motion.div>
                 ))}
              </div>

              <div className="relative">
                <input 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Send message to class..."
                  className="w-full bg-slate-800/80 border border-white/5 rounded-3xl px-8 py-5 text-sm outline-none focus:bg-slate-800 focus:border-indigo-500/50 transition-all font-medium"
                />
              </div>
           </motion.div>

           <div className="bg-gradient-to-tr from-indigo-600 to-blue-700 rounded-[3.5rem] p-10 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-12 -translate-y-12 blur-2xl" />
              <h3 className="font-black text-2xl text-white mb-2 tracking-tight group-hover:translate-x-1 transition-transform">Confidence Peak</h3>
              <p className="text-[10px] text-blue-100 uppercase font-black tracking-widest opacity-60">Synchronized Mastery Session</p>
           </div>
        </div>

      </div>
    </div>
  );
}

function ControlBtn({ icon: Icon, active, onClick, danger }: { icon: any, active: boolean, onClick: () => void, danger?: boolean }) {
  return (
    <button 
      onClick={onClick}
      className={`w-18 h-18 rounded-[2rem] flex items-center justify-center transition-all active:scale-95 border-2 ${
        danger 
        ? 'bg-slate-900 border-red-500/50 text-red-500 hover:bg-red-500/10' 
        : active 
          ? 'bg-white border-white text-slate-900 shadow-[0_0_50px_rgba(255,255,255,0.1)]' 
          : 'bg-slate-900 border-white/10 text-white hover:bg-slate-800'
      }`}
    >
      <Icon className="w-8 h-8" />
    </button>
  );
}

function Zap({ className }: { className: string }) {
  return (
    <svg 
      className={className}
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor" 
      strokeWidth="2.5"
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        d="M13 10V3L4 14h7v7l9-11h-7z" 
      />
    </svg>
  );
}
