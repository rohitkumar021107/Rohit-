import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, query, orderBy, limit, addDoc, serverTimestamp, onSnapshot } from 'firebase/firestore';
import { Send, Hash, User, Sparkles, MessageCircle, MoreHorizontal } from 'lucide-react';

export default function Chat() {
  const { user, profile } = useAuth() as any;
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(collection(db, 'chat'), orderBy('timestamp', 'desc'), limit(50));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).reverse());
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !user) return;

    try {
      await addDoc(collection(db, 'chat'), {
        text: input.trim(),
        uid: user.uid,
        name: profile?.name || 'Anonymous',
        role: profile?.role || 'student',
        timestamp: serverTimestamp()
      });
      setInput('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 h-[calc(100vh-100px)] flex flex-col">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-t-[3rem] p-8 border border-slate-100 flex items-center justify-between shadow-sm relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full translate-x-12 -translate-y-12 -z-10" />
        
        <div className="flex items-center gap-5">
          <div className="bg-slate-900 p-3.5 rounded-2xl shadow-xl shadow-slate-200">
             <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight">Main Campus Chat</h1>
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
               <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">Global Community</p>
            </div>
          </div>
        </div>
        <div className="flex -space-x-3">
           {[1, 2, 3, 4].map(i => (
             <div key={i} className="w-10 h-10 rounded-2xl border-4 border-white bg-slate-100 flex items-center justify-center overflow-hidden shadow-sm">
                 <User className="w-5 h-5 text-slate-300" />
             </div>
           ))}
           <div className="w-10 h-10 rounded-2xl border-4 border-white bg-slate-900 flex items-center justify-center text-[10px] font-black text-white shadow-xl">+24</div>
        </div>
      </motion.div>

      <div className="flex-1 overflow-y-auto bg-slate-50 border-x border-slate-100 p-8 space-y-8 scrollbar-hide">
        <AnimatePresence>
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-30">
               <Sparkles className="w-12 h-12" />
               <p className="font-bold uppercase tracking-widest text-xs">Waiting for the first spark...</p>
            </div>
          ) : messages.map((m, idx) => {
            const isMe = m.uid === user?.uid;
            return (
              <motion.div 
                key={m.id || idx}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div className={`flex items-center gap-2 mb-2 px-2 ${isMe ? 'flex-row-reverse' : ''}`}>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-white px-2 py-0.5 rounded-full border border-slate-100 shadow-sm">
                    {m.name} {m.role === 'teacher' && '🎓 Expert'}
                  </span>
                </div>
                <div 
                  className={`max-w-[85%] px-8 py-5 rounded-[2.5rem] text-sm font-semibold shadow-2xl shadow-slate-200/50 relative ${
                    isMe 
                    ? 'bg-slate-900 text-white rounded-tr-none' 
                    : 'bg-white text-slate-900 rounded-tl-none border border-slate-100'
                  }`}
                >
                  {m.text}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={scrollRef} />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-b-[3rem] p-8 border border-slate-100 shadow-2xl relative"
      >
        <form onSubmit={sendMessage} className="flex gap-4 relative">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message or ask a question..."
            className="flex-1 bg-slate-50 border-2 border-slate-100 rounded-[2rem] px-8 py-5 outline-none focus:border-blue-600 focus:bg-white transition-all font-bold text-slate-700 placeholder:text-slate-300"
          />
          <button 
            type="submit"
            disabled={!input.trim()}
            className="bg-slate-900 text-white px-8 rounded-[2rem] hover:bg-blue-600 disabled:opacity-50 transition-all shadow-xl active:scale-95 flex items-center justify-center group"
          >
            <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
