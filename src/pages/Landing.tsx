import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, Brain, Users, Trophy, MessageCircle, 
  ShieldCheck, Sparkles, User, Star, Zap, GraduationCap,
  Globe, Heart
} from 'lucide-react';
import { loginWithGoogle } from '../lib/firebase';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
  const navigate = useNavigate();
  const { user, profile, createProfile } = useAuth() as any;

  const handleJoin = async (role: 'student' | 'teacher') => {
    try {
      if (!user) {
        await loginWithGoogle();
      }
      if (profile) {
        navigate(profile.role === 'teacher' ? '/dashboard/teacher' : '/dashboard/student');
        return;
      }
      await createProfile(role);
      navigate(role === 'teacher' ? '/dashboard/teacher' : '/dashboard/student');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section id="hero" className="relative pt-32 pb-44 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 via-white to-white -z-10" />
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-3xl opacity-50 animate-pulse" />
        <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-[600px] h-[600px] bg-purple-100/40 rounded-full blur-3xl opacity-50" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-8 border border-blue-100"
          >
            <Sparkles className="w-3.5 h-3.5" /> Trusted by 500+ Students
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 mb-8 leading-[0.9]">
              Ask Doubts <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">Without Fear.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto mb-12 font-black leading-tight uppercase tracking-tighter">
              Build Real Confidence.
            </p>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
              The judgment-free zone where elite AI tutors solve your basics instantly, and verified teachers guide your mastery.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button 
                onClick={() => handleJoin('student')}
                className="group flex items-center gap-3 bg-slate-900 text-white px-10 py-6 rounded-[2rem] font-bold text-xl hover:bg-blue-600 transition-all shadow-2xl shadow-slate-200 active:scale-[0.98]"
              >
                I'm a Student <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => handleJoin('teacher')}
                className="flex items-center gap-3 bg-white text-slate-900 border-2 border-slate-100 px-10 py-6 rounded-[2rem] font-bold text-xl hover:border-slate-300 transition-all active:scale-[0.98]"
              >
                Join as Teacher
              </button>
            </div>
          </motion.div>
          
          {/* Dashboard Preview Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="mt-24 max-w-5xl mx-auto rounded-[3rem] overflow-hidden border-8 border-slate-900 shadow-2xl shadow-indigo-200/50"
          >
            <div className="bg-slate-900 h-10 flex items-center gap-2 px-6">
               <div className="w-3 h-3 bg-red-500 rounded-full" />
               <div className="w-3 h-3 bg-yellow-500 rounded-full" />
               <div className="w-3 h-3 bg-green-500 rounded-full" />
            </div>
            <img 
              src="https://images.unsplash.com/photo-1531403001884-26976be003f6?q=80&w=2070&auto=format&fit=crop" 
              alt="AskSpark App Interface" 
              className="w-full h-auto object-cover grayscale-[0.2]"
            />
          </motion.div>
        </div>
      </section>

      {/* Trusted By Grid */}
      <section className="py-20 border-y border-slate-100 bg-white">
         <div className="max-w-7xl mx-auto px-4 overflow-hidden relative">
            <div className="flex items-center justify-between gap-12 opacity-30 grayscale saturate-0 animate-infinite-scroll">
               {['Oxford', 'Stanford', 'MIT', 'Harvard', 'Yale', 'Cambridge'].map(uni => (
                 <span key={uni} className="text-3xl font-black tracking-tighter text-slate-900">{uni} Alumni Support</span>
               ))}
            </div>
         </div>
      </section>

      {/* Features - Bento Style */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
             <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Designed for Deep Learning</h2>
             <p className="text-slate-500 font-medium text-lg">We've removed the social barriers to curiosity.</p>
          </div>
          
          <div className="grid md:grid-cols-12 gap-8 h-auto lg:h-[600px]">
             <FeatureCard 
              span="md:col-span-8"
              icon={Brain}
              title="AI Response System"
              desc="Instant solutions for common doubts. Gemini-powered responses built to teach intuition, not just give answers."
              color="bg-indigo-600 text-white"
              img="https://images.unsplash.com/photo-1677442135703-1787eea5cecc?q=80&w=2070&auto=format&fit=crop"
             />
             <FeatureCard 
              span="md:col-span-4" 
              icon={Users}
              title="Verified Experts"
              desc="When AI hits a wall, teachers take over. Direct feedback from subject matter experts."
              color="bg-white text-slate-900 shadow-xl border border-slate-100"
             />
             <FeatureCard 
              span="md:col-span-4" 
              icon={Trophy}
              title="Confidence Scoring"
              desc="Track your mastery with our proprietary curiosity metrics."
              color="bg-blue-600 text-white"
             />
             <FeatureCard 
              span="md:col-span-8" 
              icon={ShieldCheck}
              title="Zero-Judgment Architecture"
              desc="Ask anonymously. No public likes or dislikes. Our platform values truth over popularity."
              color="bg-slate-900 text-white"
              img="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
             />
          </div>
        </div>
      </section>

      {/* Team/Mission Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
             <div>
               <div className="bg-purple-50 text-purple-600 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">The Mission</div>
               <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Built by Students, <br /> For Future Leaders.</h2>
               <p className="text-lg text-slate-500 mb-10 leading-relaxed font-medium">
                 We are a team of First-Year EEE students who saw how fear of judgment kills curiosity. AskSpark isn't just an app; it's a movement to make "thinking out loud" safe again.
               </p>
               <div className="space-y-6">
                  <TeamItem name="Rohit Kumar" role="Architect & Founder" />
                  <TeamItem name="P. Rohit" role="Lead Developer" />
                  <TeamItem name="Nehal" role="Product Designer" />
                  <TeamItem name="K. Hemanth" role="System Engineer" />
               </div>
             </div>
             <div className="relative">
                <div className="absolute inset-0 bg-blue-600 rounded-[4rem] rotate-3 -z-10 blur-2xl opacity-10" />
                <div className="bg-slate-50 p-12 rounded-[4rem] border border-slate-100 shadow-2xl">
                   <div className="flex gap-4 mb-8">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />)}
                   </div>
                   <p className="text-2xl font-bold text-slate-900 mb-8 leading-relaxed italic">
                     "AskSpark changed how I approach my Calculus classes. I no longer feel 'stupid' for not knowing the basics because the AI helps me catch up instantly."
                   </p>
                   <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">A</div>
                      <div>
                        <h4 className="font-black text-slate-900">Ananya Sharma</h4>
                        <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Engineering Student</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
         <div className="max-w-7xl mx-auto px-4">
            <div className="bg-gradient-to-tr from-blue-600 via-indigo-700 to-purple-800 rounded-[4rem] p-16 md:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-indigo-300">
               <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
               <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="relative"
               >
                  <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter">Ready to ignite <br /> your curiosity?</h2>
                  <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-2xl mx-auto font-medium opacity-80">
                    Join thousands of students who are building confidence one doubt at a time.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                    <button onClick={() => handleJoin('student')} className="bg-white text-blue-700 px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-blue-50 transition-all active:scale-95 shadow-xl">
                      Get Started for Free
                    </button>
                  </div>
               </motion.div>
            </div>
         </div>
      </section>

      <footer className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-3">
             <div className="bg-slate-900 p-2 rounded-xl">
                <Sparkles className="w-5 h-5 text-white" />
             </div>
             <span className="text-2xl font-black tracking-tighter">AskSpark</span>
          </div>
          <div className="flex items-center gap-10 text-sm font-bold text-slate-500 uppercase tracking-widest">
             <Link to="/chat" className="hover:text-blue-600">Privacy</Link>
             <Link to="/live" className="hover:text-blue-600">Terms</Link>
             <Link to="/" className="hover:text-blue-600">Contact</Link>
          </div>
          <p className="text-slate-400 font-medium italic">Built with <Heart className="inline w-4 h-4 text-red-500 mx-1" /> for the future of learning.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ span, icon: Icon, title, desc, color, img }: any) {
  return (
    <motion.div 
      whileHover={{ scale: 1.01 }}
      className={`${span} ${color} rounded-[3rem] p-10 flex flex-col justify-between relative overflow-hidden group shadow-lg`}
    >
      {img && (
        <div className="absolute inset-0 -z-10">
          <img src={img} className="w-full h-full object-cover opacity-10 group-hover:scale-110 transition-transform duration-700" alt={title} />
        </div>
      )}
      <div>
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${color.includes('bg-white') ? 'bg-slate-50 text-blue-600' : 'bg-white/10 text-white'}`}>
           <Icon className="w-7 h-7" />
        </div>
        <h3 className="text-3xl font-black mb-4 tracking-tight leading-[0.9]">{title}</h3>
        <p className={`${color.includes('bg-white') ? 'text-slate-500' : 'text-white/70'} text-lg font-medium leading-relaxed`}>{desc}</p>
      </div>
      <div className="mt-8 flex justify-end">
         <ArrowRight className="w-8 h-8 opacity-20" />
      </div>
    </motion.div>
  );
}

function TeamItem({ name, role }: { name: string, role: string }) {
  return (
    <div className="flex items-center gap-4 group">
       <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center font-bold text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
          <GraduationCap className="w-6 h-6" />
       </div>
       <div>
          <h4 className="font-bold text-slate-900">{name}</h4>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{role}</p>
       </div>
    </div>
  );
}

