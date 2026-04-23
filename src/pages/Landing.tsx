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
    <div className="flex flex-col bg-saas-mesh min-h-screen">
      {/* Hero Section */}
      <section id="hero" className="relative pt-32 pb-44 overflow-hidden min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 glass text-brand-blue px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-10 shadow-soft"
          >
            <Sparkles className="w-4 h-4" /> Solving 5,000+ Doubts Weekly
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-6xl md:text-[8rem] font-display font-black tracking-tight text-slate-900 mb-10 leading-[0.85]">
              Ask Doubts <br />
              <span className="text-gradient">Without Fear.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto mb-16 font-medium leading-relaxed">
              AI solves basics instantly. Expert teachers guide your mastery. <br className="hidden md:block" />
              The judgment-free zone where curiosity builds confidence.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6 items-center">
              <motion.button 
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleJoin('student')}
                className="group w-full sm:w-auto flex items-center justify-center gap-4 bg-slate-900 text-white px-12 py-6 rounded-2xl font-black text-xl transition-all shadow-[0_20px_50px_-15px_rgba(15,23,42,0.3)] hover:shadow-blue-200"
              >
                I'm a Student <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleJoin('teacher')}
                className="w-full sm:w-auto flex items-center justify-center gap-4 bg-white text-slate-900 border border-slate-200 px-12 py-6 rounded-2xl font-black text-xl transition-all hover:bg-slate-50 shadow-soft"
              >
                Join as Teacher
              </motion.button>
            </div>
          </motion.div>
          
          {/* Dash Preview */}
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="mt-32 max-w-6xl mx-auto rounded-[3.5rem] overflow-hidden border border-white/50 shadow-glass glass"
          >
            <div className="bg-white/40 h-12 flex items-center gap-2 px-8 border-b border-white/50">
               <div className="w-3 h-3 bg-red-400/40 rounded-full" />
               <div className="w-3 h-3 bg-yellow-400/40 rounded-full" />
               <div className="w-3 h-3 bg-green-400/40 rounded-full" />
            </div>
            <img 
              src="https://images.unsplash.com/photo-1531403001884-26976be003f6?q=80&w=2070&auto=format&fit=crop" 
              alt="AskSpark App Interface - A modern dashboard for student doubt resolution" 
              loading="lazy"
              className="w-full h-auto object-cover grayscale-[0.3] opacity-90"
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

      {/* How it Works Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-24">
             <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">Process</div>
             <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter">Knowledge in <span className="text-blue-600">3 Beats.</span></h2>
          </div>

          <div className="grid md:grid-cols-3 gap-16 relative">
             {/* Connector Line */}
             <div className="hidden md:block absolute top-[60px] left-[10%] right-[10%] h-[2px] bg-slate-100 -z-10">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                  className="h-full bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)]"
                />
             </div>

             <ProcessStep 
              num="01" 
              title="Ignite Doubt" 
              desc="Ask anything. Snap a photo of a problem or type your curiosity. Zero judgment, instant reception."
              icon={Zap}
             />
             <ProcessStep 
              num="02" 
              title="AI Flash" 
              desc="Our Spark AI identifies the subject and provides an intuitive, step-by-step resolution within seconds."
              icon={Brain}
             />
             <ProcessStep 
              num="03" 
              title="Expert Merge" 
              desc="Verified teachers step in for deep complexity, ensuring your intuition transforms into permanent mastery."
              icon={GraduationCap}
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
               <div className="grid sm:grid-cols-2 gap-8">
                  <TeamItem 
                     name="Rohit Kumar" 
                     role="Leader" 
                     initials="RK" 
                     imageUrl="https://images.unsplash.com/photo-1558222218-b7b54eede3f3?q=100&w=600&auto=format&fit=crop"
                   />
                  <TeamItem 
                     name="Nehal" 
                     role="Designer" 
                     initials="N" 
                     imageUrl="https://images.unsplash.com/photo-1533929702053-9986939ea193?q=100&w=600&auto=format&fit=crop"
                   />
                  <TeamItem 
                     name="K. Hemanth" 
                     role="Developer" 
                     initials="KH" 
                     imageUrl="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=100&w=600&auto=format&fit=crop"
                   />
                  <TeamItem 
                     name="P. Rohit" 
                     role="Tester" 
                     initials="PR" 
                     imageUrl="https://images.unsplash.com/photo-1590086782792-42dd2350140d?q=100&w=600&auto=format&fit=crop"
                   />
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
      <section className="py-32">
         <div className="max-w-7xl mx-auto px-4">
            <div className="bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 rounded-[5rem] p-16 md:p-32 text-center text-white relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
               <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
               <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative z-10"
               >
                  <Sparkles className="w-16 h-16 text-blue-400 mx-auto mb-10 animate-bounce" />
                  <h2 className="text-5xl md:text-8xl font-black mb-10 tracking-tighter leading-[0.9]">Ready to ignite <br /> your curiosity?</h2>
                  <p className="text-xl md:text-3xl text-blue-200/60 mb-16 max-w-2xl mx-auto font-black uppercase tracking-widest italic leading-tight">
                    Join the ranks of students who are building power, one question at a time.
                  </p>
                  <div className="flex flex-wrap justify-center gap-6">
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleJoin('student')} 
                      className="bg-blue-600 text-white px-14 py-6 rounded-full font-black text-2xl hover:bg-blue-500 transition-all shadow-2xl shadow-blue-500/20"
                    >
                      Start Free Journey
                    </motion.button>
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
             <Link to="/" className="hover:text-blue-600">Home</Link>
             <Link to="/chat" className="hover:text-blue-600">Community</Link>
             <Link to="/live" className="hover:text-blue-600">Live</Link>
          </div>
          <p className="text-slate-400 font-medium italic">Built with <Heart className="inline w-4 h-4 text-red-500 mx-1" /> for the future of learning.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ span, icon: Icon, title, desc, color, img }: any) {
  const isWhite = color === 'bg-white';
  
  return (
    <motion.div 
      whileHover={{ y: -5, scale: 1.02 }}
      className={`${span} glass rounded-[3rem] p-12 flex flex-col justify-between relative overflow-hidden group shadow-soft border-white/50 h-[400px]`}
    >
      {img && (
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <img src={img} className="w-full h-full object-cover opacity-5 group-hover:scale-110 transition-transform duration-1000" alt={title} loading="lazy" />
        </div>
      )}
      <div>
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-10 bg-gradient-to-tr ${color === 'bg-indigo-600' ? 'from-indigo-600 to-purple-600' : color === 'bg-blue-600' ? 'from-blue-600 to-indigo-600' : 'from-slate-800 to-slate-900'} text-white shadow-lg`}>
           <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-3xl font-display font-black mb-6 tracking-tight text-slate-900">{title}</h3>
        <p className="text-slate-500 text-lg font-medium leading-relaxed">{desc}</p>
      </div>
      <div className="mt-10 flex justify-end">
         <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all">
            <ArrowRight className="w-6 h-6" />
         </div>
      </div>
    </motion.div>
  );
}

function ProcessStep({ num, title, desc, icon: Icon }: any) {
  return (
    <div className="text-center group">
       <div className="relative mb-10 inline-block">
          <div className="absolute inset-0 bg-blue-600 rounded-[2.5rem] rotate-6 group-hover:rotate-12 transition-transform blur-lg opacity-10" />
          <div className="relative w-32 h-32 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl flex items-center justify-center group-hover:border-blue-200 transition-all">
             <Icon className="w-12 h-12 text-slate-900 group-hover:text-blue-600 transition-colors" />
             <div className="absolute -top-3 -right-3 w-10 h-10 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black text-xs shadow-lg">
                {num}
             </div>
          </div>
       </div>
       <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{title}</h3>
       <p className="text-slate-500 font-medium leading-relaxed max-w-[280px] mx-auto text-sm">{desc}</p>
    </div>
  );
}

function TeamItem({ name, role, imageUrl, initials }: { name: string, role: string, imageUrl?: string, initials?: string }) {
  return (
    <div className="flex items-center gap-5 group">
       <div className="w-16 h-16 bg-slate-50 rounded-[1.25rem] flex items-center justify-center font-black text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all overflow-hidden border border-slate-100 shadow-sm relative">
          {imageUrl ? (
            <img src={imageUrl} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          ) : (
            <span className="text-xl uppercase tracking-tighter">{initials || name.charAt(0)}</span>
          )}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
       </div>
       <div>
          <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">{name}</h4>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">{role}</p>
       </div>
    </div>
  );
}

