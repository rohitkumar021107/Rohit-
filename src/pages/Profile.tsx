import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { doc, updateDoc, collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { 
  User, Mail, Shield, BookOpen, Trophy, Clock, 
  Target, Laptop, Edit3, Save, X, Sparkles,
  ArrowRight, Award, Zap, Star, CheckCircle, Brain
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Profile() {
  const { user, profile } = useAuth() as any;
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile?.name || '');
  const [subjects, setSubjects] = useState(profile?.subjects?.join(', ') || '');
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setSubjects(profile.subjects?.join(', ') || '');
      loadHistory();
    }
  }, [profile]);

  const loadHistory = async () => {
    if (!user) return;
    setLoading(true);
    const isTeacher = profile?.role === 'teacher';
    const q = query(
      collection(db, isTeacher ? 'answers' : 'doubts'),
      where(isTeacher ? 'teacherId' : 'studentId', '==', user.uid),
      orderBy('createdAt', 'desc'),
      limit(10)
    );
    try {
      const snap = await getDocs(q);
      setHistory(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (err) {
      console.error("Failed to load history:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!user) return;
    const updates: any = { name };
    if (profile.role === 'teacher') {
      updates.subjects = subjects.split(',').map(s => s.trim()).filter(s => s !== '');
    }
    await updateDoc(doc(db, 'users', user.uid), updates);
    setEditing(false);
  };

  if (!profile) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid lg:grid-cols-4 gap-10">
        {/* Profile Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[3.5rem] p-10 border border-slate-100 shadow-2xl shadow-slate-100 text-center relative overflow-hidden"
          >
             <div className="absolute top-0 left-0 w-full h-32 bg-slate-50 -z-10" />
             
             <div className="relative inline-block mb-8">
               <div className="w-40 h-40 bg-white rounded-[3rem] mx-auto flex items-center justify-center border-8 border-white shadow-2xl overflow-hidden ring-1 ring-slate-100">
                 {user?.photoURL ? (
                   <img src={user.photoURL} alt="profile" className="w-full h-full object-cover" />
                 ) : (
                   <User className="w-20 h-20 text-slate-200" />
                 )}
               </div>
               <button 
                onClick={() => setEditing(!editing)}
                className="absolute bottom-2 right-2 bg-slate-900 text-white p-3 rounded-2xl shadow-xl hover:bg-blue-600 transition-all border-4 border-white"
               >
                 {editing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
               </button>
             </div>

             <AnimatePresence mode="wait">
               {editing ? (
                 <motion.div 
                   key="editing"
                   initial={{ opacity: 0, scale: 0.95 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.95 }}
                   className="space-y-4"
                 >
                   <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Name</label>
                      <input 
                        value={name} 
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 py-3 text-center font-bold text-slate-900 focus:border-blue-600 outline-none transition-all"
                      />
                   </div>
                   {profile.role === 'teacher' && (
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Specialties</label>
                        <input 
                          placeholder="Mathematics, Physics..."
                          value={subjects} 
                          onChange={(e) => setSubjects(e.target.value)}
                          className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 py-3 text-center text-sm font-bold focus:border-blue-600 outline-none transition-all"
                        />
                      </div>
                   )}
                   <button 
                    onClick={handleUpdate} 
                    className="w-full bg-blue-600 text-white rounded-2xl py-4 font-black flex items-center justify-center gap-2 shadow-xl shadow-blue-100 active:scale-95 transition-all text-sm uppercase tracking-widest"
                   >
                     <Save className="w-4 h-4" /> Save Changes
                   </button>
                 </motion.div>
               ) : (
                 <motion.div
                  key="display"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                 >
                   <h2 className="text-3xl font-black text-slate-900 mb-1 tracking-tighter">{profile.name}</h2>
                   <div className="flex items-center justify-center gap-2 mb-8">
                      <span className="bg-indigo-50 text-indigo-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100">
                        {profile.role}
                      </span>
                      {profile.isExpert && (
                        <span className="bg-yellow-50 text-yellow-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-yellow-100 flex items-center gap-1">
                           <Award className="w-3 h-3" /> Expert
                        </span>
                      )}
                   </div>
                 </motion.div>
               )}
             </AnimatePresence>

             <div className="pt-8 mt-4 border-t border-slate-100 space-y-5">
               <div className="flex items-center gap-4 text-slate-600 group">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Address</p>
                    <span className="text-sm font-bold text-slate-900 truncate block w-40">{profile.email}</span>
                  </div>
               </div>
               <div className="flex items-center gap-4 text-slate-600 group">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-green-50 group-hover:text-green-600 transition-all">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Account Type</p>
                    <span className="text-sm font-bold text-slate-900">Verified Educator</span>
                  </div>
               </div>
             </div>
          </motion.div>

          {profile.role === 'student' ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-indigo-700 via-blue-800 to-purple-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
              <Trophy className="w-12 h-12 mb-6 text-indigo-300 group-hover:scale-110 transition-transform" />
              <div className="relative">
                <div className="text-indigo-200 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Growth Milestone</div>
                <div className="text-5xl font-black mb-6 tracking-tighter">{profile.confidenceScore || 50}%</div>
                <div className="h-2.5 bg-white/10 rounded-full overflow-hidden mb-6">
                   <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${profile.confidenceScore || 50}%` }}
                    className="h-full bg-white shadow-glow" 
                   />
                </div>
                <p className="text-sm text-indigo-100 leading-relaxed font-medium opacity-80 bg-white/5 p-4 rounded-2xl italic">
                  "Small steps of curiosity lead to giant leaps of confidence."
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden"
            >
               <BookOpen className="w-12 h-12 mb-8 text-blue-400" />
               <h3 className="font-black text-xl mb-6 tracking-tight">Active Domains</h3>
               <div className="flex flex-wrap gap-2">
                 {profile.subjects?.length > 0 ? profile.subjects.map((s: string) => (
                   <span key={s} className="bg-slate-800 text-slate-200 px-4 py-2 rounded-xl border border-slate-700 text-xs font-bold hover:bg-blue-600 hover:border-blue-500 transition-colors cursor-default">{s}</span>
                 )) : <span className="text-slate-500 text-sm italic">No subjects listed</span>}
               </div>
               <div className="mt-10 pt-10 border-t border-slate-800">
                  <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest text-slate-400">
                     <span>Expertise Level</span>
                     <span className="text-blue-400">Pro Educator</span>
                  </div>
               </div>
            </motion.div>
          )}

          {/* Badges Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-xl relative overflow-hidden"
          >
             <h3 className="font-black text-xs uppercase tracking-widest text-slate-900 mb-8 flex items-center gap-2">
                <Award className="w-4 h-4 text-blue-600" /> Achievements
             </h3>
             <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Zap, label: 'Fast Solver', color: 'bg-blue-50 text-blue-600' },
                  { icon: Brain, label: 'Intuitionist', color: 'bg-indigo-50 text-indigo-600' },
                  { icon: Heart, label: 'Kind Heart', color: 'bg-red-50 text-red-600' },
                  { icon: Star, label: '5-Star Hub', color: 'bg-yellow-50 text-yellow-600' }
                ].map((badge) => (
                  <div key={badge.label} className="flex flex-col items-center gap-3 p-4 bg-slate-50 rounded-3xl border border-white group hover:bg-white hover:shadow-xl transition-all">
                     <div className={`p-3 rounded-2xl ${badge.color} group-hover:scale-110 transition-transform`}>
                        <badge.icon className="w-5 h-5" />
                     </div>
                     <span className="text-[10px] font-black uppercase tracking-tighter text-slate-400 group-hover:text-slate-900 transition-colors">{badge.label}</span>
                  </div>
                ))}
             </div>
          </motion.div>
        </div>

        {/* Profile Main Content */}
        <div className="lg:col-span-3 space-y-10">
           <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <ProfileStatCard label={profile.role === 'teacher' ? 'Doubt Resolved' : 'Doubts Raised'} value={profile.doubtsCount || 0} icon={Zap} color="blue" />
              <ProfileStatCard label="Peer Rating" value={profile.rating || 5.0} icon={Star} color="yellow" />
              <ProfileStatCard label="Online Hours" value="128h" icon={Laptop} color="indigo" />
           </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-[4rem] p-12 border border-slate-100 shadow-xl"
            >
              <div className="flex items-center justify-between mb-10">
                 <div>
                   <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Contribution Timeline</h3>
                   <p className="text-slate-400 font-medium uppercase tracking-widest text-[10px] mt-1">Your recent activity on AskSpark</p>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Real-time Sync</span>
                 </div>
              </div>

              <div className="space-y-4">
                {loading ? (
                   <div className="space-y-4">
                      {[1,2,3].map(i => (
                        <div key={i} className="h-24 bg-slate-50 rounded-3xl animate-pulse" />
                      ))}
                   </div>
                ) : history.length === 0 ? (
                  <div className="p-24 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-100">
                    <Sparkles className="w-16 h-16 text-slate-200 mx-auto mb-6" />
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No history found</h3>
                    <p className="text-slate-400 font-medium max-w-xs mx-auto">Start asking or answering doubts to build your learning legacy.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {history.map((item, idx) => (
                      <motion.div 
                        key={item.id} 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="flex items-center justify-between p-8 bg-white hover:bg-slate-50 rounded-[2.5rem] border border-slate-100 transition-all group cursor-pointer shadow-sm hover:shadow-md"
                      >
                         <div className="flex items-center gap-6">
                            <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all shrink-0">
                               {profile?.role === 'teacher' ? <CheckCircle className="w-6 h-6" /> : <Brain className="w-6 h-6" />}
                            </div>
                            <div>
                               <div className="font-bold text-slate-900 text-lg leading-tight group-hover:text-blue-600 transition-colors line-clamp-1 mb-1">
                                  {profile?.role === 'teacher' ? item.answerText : item.question}
                               </div>
                               <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                  {new Date(item.createdAt?.seconds * 1000).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                               </div>
                            </div>
                         </div>
                         <ArrowRight className="w-6 h-6 text-slate-200 group-hover:text-blue-600 group-hover:translate-x-2 transition-all shrink-0" />
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
        </div>
      </div>
    </div>
  );
}

function ProfileStatCard({ label, value, icon: Icon, color }: any) {
  const colorMap: any = {
    blue: "bg-blue-50 text-blue-600",
    yellow: "bg-yellow-50 text-yellow-600",
    indigo: "bg-indigo-50 text-indigo-600",
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-[2.5rem] border border-slate-100 text-center shadow-sm relative overflow-hidden group"
    >
      <div className={`w-14 h-14 rounded-2xl ${colorMap[color]} mx-auto mb-6 flex items-center justify-center transition-transform group-hover:rotate-12`}>
        <Icon className="w-7 h-7" />
      </div>
      <div className="text-4xl font-black text-slate-900 tracking-tighter mb-1">{value}</div>
      <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest leading-tight">{label}</div>
    </motion.div>
  );
}
