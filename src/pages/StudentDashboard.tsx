import React, { useEffect, useState } from 'react';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db, seedDemoData } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, Brain, Clock, CheckCircle, Plus, 
  ArrowRight, Trophy, Zap, BookOpen, 
  Sparkles, Layers, History, TrendingUp, Loader2,
  AlertCircle, CheckCircle2, Star
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import VisualSkeleton from '../components/VisualSkeleton';

export default function StudentDashboard() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [doubts, setDoubts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'doubts'),
      where('studentId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setDoubts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const handleSeed = async () => {
    if (!user) return;
    setSeeding(true);
    try {
      await seedDemoData(user.uid, profile?.name || 'Student');
    } catch (err) {
      console.error("Seeding failed", err);
    } finally {
      setSeeding(false);
    }
  };

  const stats = [
    { label: 'Doubts Asked', value: doubts.length, icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Resolved', value: doubts.filter(d => d.status === 'answered').length, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Spark Streak', value: '7 Days', icon: Zap, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Global Rank', value: '#124', icon: Trophy, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  // Daily Goal Logic (Mock for now, 1 doubt per day)
  const todayDoubts = doubts.filter(d => {
    if (!d.createdAt?.seconds) return false;
    const date = new Date(d.createdAt.seconds * 1000);
    return date.toDateString() === new Date().toDateString();
  }).length;

  return (
    <div className="bg-saas-mesh min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-3 text-blue-600 font-black uppercase tracking-[0.2em] text-[10px] mb-2">
             <Zap className="w-3 h-3" /> Student Central
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter">
            Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">{profile?.name?.split(' ')[0] || 'Explorer'}</span>
          </h1>
        </motion.div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end">
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Daily Spark Goal</div>
             <div className="flex items-center gap-3">
                <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                   <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: todayDoubts > 0 ? '100%' : '20%' }}
                    className="h-full bg-blue-600"
                   />
                </div>
                <span className="text-xs font-bold text-slate-900">{todayDoubts}/1</span>
             </div>
          </div>
          <Link 
            to="/ask" 
            className="bg-slate-900 text-white px-8 py-5 rounded-[2rem] font-bold text-lg flex items-center gap-3 hover:bg-blue-600 transition-all shadow-xl shadow-blue-100 active:scale-95 group"
          >
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" /> Ask New Doubt
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Left Column: Stats & Doubts */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {loading ? (
              [1, 2, 3, 4].map(i => <VisualSkeleton key={i} type="stat" />)
            ) : (
              stats.map((s, idx) => (
                <motion.div 
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass p-8 rounded-[3rem] border-white shadow-soft hover:shadow-xl transition-all group relative overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-14 h-14 ${s.bg} rounded-bl-[3rem] flex items-center justify-center -translate-y-2 translate-x-2 transition-transform group-hover:translate-y-0 group-hover:translate-x-0`}>
                     <s.icon className={`w-5 h-5 ${s.color}`} />
                  </div>
                  <div className="text-4xl font-black text-slate-900 mb-1 tracking-tighter">{s.value}</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{s.label}</div>
                </motion.div>
              ))
            )}
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-4">
             <QuickAction to="/chat" icon={Layers} label="Groups" desc="Subject chat" />
             <QuickAction to="/live" icon={History} label="History" desc="Past classes" />
             <QuickAction to="/live" icon={TrendingUp} label="Roadmaps" desc="Pathways" />
          </div>

          {/* Recent Doubts */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
               <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                 <MessageSquare className="w-6 h-6 text-blue-600" /> Recent Doubts
               </h2>
               <div className="bg-slate-100 p-1 rounded-xl flex gap-1">
                  <button className="bg-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">All</button>
                  <button className="text-xs font-bold px-3 py-1.5 text-slate-400">Resolved</button>
               </div>
            </div>

            {loading ? (
              <VisualSkeleton type="list" />
            ) : doubts.length > 0 ? (
              <div className="grid gap-4">
                <AnimatePresence>
                  {doubts.map((d) => (
                    <DoubtCard key={d.id} doubt={d} onClick={() => navigate(`/doubt/${d.id}`)} />
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white p-12 rounded-[3rem] border-2 border-dashed border-slate-200 text-center"
              >
                <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                   <Brain className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No doubts yet!</h3>
                <p className="text-slate-500 mb-8 max-w-sm mx-auto">Build your confidence by asking your first question. AI is ready to help!</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link to="/ask" className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all">
                    Ask First Doubt
                  </Link>
                  <button 
                    onClick={handleSeed}
                    disabled={seeding}
                    className="flex items-center justify-center gap-2 bg-slate-100 text-slate-600 px-8 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all disabled:opacity-50"
                  >
                    {seeding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />} 
                    Try Demo Mode
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Right Column: Profile & Progress */}
        <div className="lg:col-span-4 space-y-10">
          {/* Confidence Score Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-tr from-blue-700 via-indigo-700 to-purple-800 rounded-[3.5rem] p-10 text-white shadow-2xl shadow-blue-100 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-bl-[5rem] -translate-y-10 translate-x-10 blur-2xl group-hover:scale-125 transition-transform duration-700" />
            
            <Zap className="w-12 h-12 mb-8 text-blue-300" />
            <h3 className="text-2xl font-black mb-2 leading-tight">Mastery Score</h3>
            <p className="text-blue-200 text-sm font-medium mb-10 opacity-80">Track how your curiosity transforms into knowledge.</p>
            
            <div className="space-y-6">
              <div className="flex items-end justify-between">
                <div className="text-7xl font-black tracking-tighter leading-none">
                   {profile?.confidenceScore || 50}<span className="text-2xl text-blue-300 opacity-50">%</span>
                </div>
                <div className="text-right">
                   <div className="text-blue-300 text-[10px] font-black uppercase tracking-widest mb-1">Status</div>
                   <div className="bg-blue-300/20 px-3 py-1 rounded-full text-xs font-bold border border-white/10">Intermediate</div>
                </div>
              </div>
              
              <div className="space-y-3">
                 <div className="h-3 bg-white/20 rounded-full overflow-hidden border border-white/5 shadow-inner">
                   <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${profile?.confidenceScore || 50}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                   />
                 </div>
                 <div className="flex justify-between text-[10px] font-bold text-blue-200 uppercase tracking-widest">
                    <span>Novice</span>
                    <span>Expert</span>
                 </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Help Section */}
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
             <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2 uppercase tracking-widest text-xs">
                <BookOpen className="w-4 h-4 text-blue-600" /> Subject Focus
             </h3>
             <div className="space-y-4">
               {['Mathematics', 'Physics', 'Programming'].map((sub) => (
                 <div key={sub} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl group hover:bg-blue-50 transition-colors">
                    <span className="font-bold text-slate-700 group-hover:text-blue-600 transition-colors uppercase tracking-widest text-[10px]">{sub}</span>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                 </div>
               ))}
             </div>
          </div>

          {/* Feedback Hub */}
          <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white overflow-hidden relative group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600 rounded-full blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity" />
             <Star className="w-10 h-10 mb-6 text-yellow-400 fill-yellow-400 animate-pulse" />
             <h3 className="text-2xl font-black mb-2">Feedback Hub</h3>
             <p className="text-slate-400 text-sm font-medium mb-8 leading-relaxed">Your feedback helps Spark AI and our teachers get better for you.</p>
             
             <div className="space-y-3">
                {doubts.filter(d => d.status === 'answered').slice(0, 2).map((d) => (
                  <Link 
                    key={d.id}
                    to={`/doubt/${d.id}`}
                    className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group/item"
                  >
                     <div className="min-w-0">
                        <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1 truncate">{d.question}</div>
                        <div className="text-xs font-bold text-slate-200">Needs Rating</div>
                     </div>
                     <ArrowRight className="w-4 h-4 text-slate-500 group-hover/item:translate-x-1 transition-all" />
                  </Link>
                ))}
                {doubts.filter(d => d.status === 'answered').length === 0 && (
                   <div className="text-xs font-bold text-slate-500 italic">No answered doubts yet.</div>
                )}
             </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

function QuickAction({ to, icon: Icon, label, desc }: any) {
  return (
    <Link to={to} className="glass p-6 rounded-[2rem] border-white shadow-soft hover:shadow-md transition-all group">
       <div className="bg-slate-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-50 transition-colors">
          <Icon className="w-6 h-6 text-slate-400 group-hover:text-blue-600" />
       </div>
       <div className="font-black text-slate-900 tracking-tight">{label}</div>
       <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{desc}</div>
    </Link>
  );
}

function DoubtCard({ doubt, onClick }: { doubt: any, onClick: () => void }) {
  const styles: any = {
    pending: { bg: 'bg-orange-50', text: 'text-orange-600', icon: AlertCircle, label: 'Pending' },
    ai_answered: { bg: 'bg-indigo-50', text: 'text-indigo-600', icon: Brain, label: 'AI Resolved' },
    answered: { bg: 'bg-green-50', text: 'text-green-600', icon: CheckCircle2, label: 'Resolved' }
  };
  
  const current = styles[doubt.status] || { bg: 'bg-slate-50', text: 'text-slate-500', icon: Clock, label: doubt.status };
  const Icon = current.icon;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      onClick={onClick}
      className="glass p-8 rounded-[3rem] border-white hover:border-blue-200 transition-all group shadow-soft hover:shadow-2xl hover:shadow-blue-50/50 cursor-pointer flex items-center justify-between"
    >
      <div className="flex gap-8 items-center flex-1 min-w-0">
        <div className="hidden sm:flex w-20 h-20 rounded-[2rem] bg-slate-50 items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shrink-0 shadow-inner overflow-hidden">
           {doubt.imageUrl ? (
             <img src={doubt.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="attachment" />
           ) : (
             <Zap className="w-8 h-8 group-hover:rotate-12 transition-transform" />
           )}
        </div>
        <div className="flex-1 min-w-0">
           <div className="flex items-center gap-3 mb-3">
              <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.15em] border ${current.bg} ${current.text} border-transparent shadow-sm`}>
                <Icon className="w-3 h-3 inline-block mr-1.5 mb-0.5" /> {current.label}
              </span>
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full">{doubt.subject || 'General'}</span>
           </div>
           <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1 truncate tracking-tight">{doubt.question}</h3>
           <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 mt-2 opacity-60">
              <Clock className="w-3 h-3" /> {doubt.createdAt?.seconds ? new Date(doubt.createdAt.seconds * 1000).toLocaleDateString() : 'Just now'}
           </p>
        </div>
      </div>
      <div className="bg-slate-50 p-4 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-all ml-6 shrink-0">
        <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.div>
  );
}
