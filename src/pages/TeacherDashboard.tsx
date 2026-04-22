import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, BookOpen, Clock, ArrowRight, Brain, 
  Search, Filter, Sparkles, Video, Star, AlertCircle,
  TrendingUp, CheckCircle, Zap
} from 'lucide-react';
import VisualSkeleton from '../components/VisualSkeleton';

export default function TeacherDashboard() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [doubts, setDoubts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, 'doubts'),
      where('status', 'in', ['pending', 'ai_answered']),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setDoubts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    }, (error) => {
      console.error(error);
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const filteredDoubts = doubts.filter(d => {
    const matchesSubject = selectedSubject === 'All' || d.subject === selectedSubject;
    const matchesSearch = d.question.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const subjects = ['All', 'Mathematics', 'Physics', 'Programming', 'Chemistry', 'Biology'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-3 text-indigo-600 font-black uppercase tracking-[0.2em] text-[10px] mb-2">
             <Star className="w-3 h-3" /> Expert Panel
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter">
            Hello, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">{profile?.name?.split(' ')[0] || 'Teacher'}</span>
          </h1>
        </motion.div>

        <div className="bg-white p-2 rounded-2xl border border-slate-100 flex gap-2">
          {['Overview', 'Performance', 'Settings'].map(tab => (
            <button key={tab} className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${tab === 'Overview' ? 'bg-slate-900 text-white' : 'text-slate-400 hover:text-slate-900'}`}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid lg:grid-cols-4 gap-6 mb-12">
        {loading ? (
          [1,2,3,4].map(i => <VisualSkeleton key={i} type="stat" />)
        ) : (
          <>
            <TeacherStatCard icon={CheckCircle} label="Solved Doubts" value={profile?.doubtsCount || 0} color="text-green-600" bg="bg-green-50" />
            <TeacherStatCard icon={Star} label="Rating" value={profile?.rating || 5.0} color="text-yellow-600" bg="bg-yellow-50" />
            <TeacherStatCard icon={Clock} label="Live Queue" value={doubts.length} color="text-orange-600" bg="bg-orange-50" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-slate-900 p-8 rounded-[3rem] text-white flex flex-col justify-between shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full translate-x-12 -translate-y-12 blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
              <div className="bg-blue-600/20 p-3 rounded-2xl w-fit mb-4">
                 <Video className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1 leading-tight">Classroom</h3>
                <p className="text-slate-400 text-[10px] uppercase font-black tracking-widest mb-4">Go Live with Students</p>
                <button 
                  onClick={() => navigate('/live')}
                  className="w-full bg-blue-600 py-3 rounded-2xl font-black text-xs hover:bg-blue-700 transition-all active:scale-95 uppercase tracking-widest shadow-lg shadow-blue-900/40"
                >
                  Start Session
                </button>
              </div>
            </motion.div>
          </>
        )}
      </div>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Filtering Sidebar */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full -translate-y-10 translate-x-10 -z-10" />
             <h3 className="font-black text-slate-900 mb-8 flex items-center gap-2 uppercase tracking-widest text-[10px]">
               <Filter className="w-4 h-4 text-blue-600" /> Subjects
             </h3>
             <div className="space-y-1">
               {subjects.map(s => (
                 <button
                  key={s}
                  onClick={() => setSelectedSubject(s)}
                  className={`w-full text-left px-5 py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-between group ${
                    selectedSubject === s 
                    ? 'bg-blue-600 text-white shadow-xl shadow-blue-100' 
                    : 'text-slate-500 hover:bg-slate-50'
                  }`}
                 >
                   {s}
                   {selectedSubject === s && <motion.div layoutId="dot" className="w-1.5 h-1.5 bg-white rounded-full shadow-glow" />}
                 </button>
               ))}
             </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-700 to-blue-800 p-10 rounded-[3rem] text-white relative overflow-hidden shadow-2xl">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
             <Zap className="w-12 h-12 mb-8 text-indigo-300" />
             <h3 className="font-black text-xl mb-3 leading-tight tracking-tight">Expert Advice</h3>
             <p className="text-sm text-indigo-100 leading-relaxed font-medium opacity-80 mb-6">
               "Students remember 10% of what they read, but 90% of what they teach to themselves through intuition."
             </p>
             <div className="bg-white/10 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest inline-block border border-white/5">
                Weekly Reflection
             </div>
          </div>
        </div>

        {/* Doubt Queue */}
        <div className="lg:col-span-9 space-y-8">
          <div className="bg-white p-4 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-6 px-10 relative group">
             <Search className="w-6 h-6 text-slate-300 group-focus-within:text-blue-500 transition-colors" />
             <input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by student name or question topic..." 
              className="flex-1 bg-transparent outline-none py-4 font-bold text-slate-600 placeholder:text-slate-300 text-lg"
             />
             <div className="hidden md:flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Queue</span>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
             </div>
          </div>

          <div className="space-y-6">
            {loading ? (
              <VisualSkeleton type="list" />
            ) : filteredDoubts.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-20 text-center bg-white rounded-[4rem] border-2 border-dashed border-slate-100"
              >
                <Sparkles className="w-16 h-16 text-slate-200 mx-auto mb-6" />
                <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tighter">All Clear!</h3>
                <p className="text-slate-400 font-medium max-w-sm mx-auto uppercase tracking-widest text-[10px]">No pending doubts in this category. Enjoy the calm!</p>
              </motion.div>
            ) : (
              <AnimatePresence>
                {filteredDoubts.map((doubt, index) => (
                  <TeacherDoubtCard key={doubt.id} doubt={doubt} onClick={() => navigate(`/doubt/${doubt.id}`)} />
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function TeacherStatCard({ icon: Icon, label, value, color, bg }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all relative overflow-hidden group"
    >
       <div className={`p-4 rounded-3xl ${bg} ${color} w-fit mb-6 transition-transform group-hover:scale-110`}>
          <Icon className="w-6 h-6" />
       </div>
       <div>
         <div className="text-4xl font-black text-slate-900 tracking-tighter mb-1">{value}</div>
         <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{label}</div>
       </div>
    </motion.div>
  );
}

function TeacherDoubtCard({ doubt, onClick }: { doubt: any, onClick: () => void }) {
  const isAIAssisted = doubt.status === 'ai_answered';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-100 transition-all group overflow-hidden relative"
    >
      <div className={`absolute left-0 top-0 bottom-0 w-3 ${isAIAssisted ? 'bg-indigo-600' : 'bg-orange-500'}`} />
      
      <div className="flex flex-col md:flex-row items-start justify-between gap-10">
         <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-6">
               <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-xl shadow-lg">
                  {doubt.studentName.charAt(0)}
               </div>
               <div>
                  <h4 className="font-black text-slate-900 text-lg leading-tight uppercase tracking-widest">{doubt.studentName}</h4>
                  <p className="text-indigo-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                     <Clock className="w-3 h-3" /> {new Date(doubt.createdAt?.seconds * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
               </div>
            </div>

            <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter leading-tight group-hover:text-indigo-600 transition-colors cursor-pointer" onClick={onClick}>
              {doubt.question}
            </h3>
            <p className="text-slate-500 text-lg font-medium leading-relaxed mb-8 line-clamp-2 italic opacity-80">"{doubt.explanation}"</p>

            <div className="flex items-center gap-4">
               <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${isAIAssisted ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-orange-50 text-orange-600 border-orange-100'}`}>
                  {isAIAssisted ? (
                    <span className="flex items-center gap-2"><Brain className="w-3 h-3" /> AI Responded</span>
                  ) : (
                    <span className="flex items-center gap-2"><AlertCircle className="w-3 h-3" /> Needs Attention</span>
                  )}
               </div>
               <span className="bg-slate-50 text-slate-400 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-slate-100">{doubt.subject || 'General'}</span>
            </div>
         </div>

         <div className="w-full md:w-auto h-full flex flex-col justify-between items-end gap-10">
            {doubt.imageUrl && (
              <div className="w-32 h-32 md:w-44 md:h-44 rounded-[2.5rem] overflow-hidden border-4 border-slate-50 shadow-inner p-2 bg-slate-50 group-hover:rotate-2 transition-transform duration-500">
                 <img src={doubt.imageUrl} alt="Context" className="w-full h-full object-cover rounded-2xl" />
              </div>
            )}
            <button 
              onClick={onClick}
              className="bg-slate-900 text-white px-10 py-5 rounded-[2rem] font-black text-lg flex items-center gap-3 hover:bg-indigo-600 transition-all active:scale-95 group shadow-xl shadow-slate-100"
            >
              Solve Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
         </div>
      </div>
    </motion.div>
  );
}
