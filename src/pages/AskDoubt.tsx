import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db, storage } from '../lib/firebase';
import { collection, addDoc, serverTimestamp, doc, getDoc, updateDoc } from 'firebase/firestore';
import { ref, uploadString, getDownloadURL } from 'firebase/storage';
import { solveSimpleDoubt } from '../lib/gemini';
import { 
  Camera, Upload, Send, X, Image as ImageIcon, 
  Sparkles, Loader2, CheckCircle, Brain, Target, 
  ArrowLeft, ArrowRight, AlertCircle
} from 'lucide-react';

export default function AskDoubt() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  
  const [question, setQuestion] = useState('');
  const [explanation, setExplanation] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [step, setStep] = useState(1); // 1: Input, 2: Preview/Submit
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!question.trim() || submitting) return;

    setSubmitting(true);
    setError(null);
    
    try {
      // 1. Solve with AI first
      const result = await solveSimpleDoubt(question, explanation);
      
      // 2. Upload Image to Storage if exists
      let imageUrl = null;
      if (image) {
        try {
          const storageRef = ref(storage, `doubts/${user?.uid}/${Date.now()}.jpg`);
          await uploadString(storageRef, image, 'data_url');
          imageUrl = await getDownloadURL(storageRef);
        } catch (storageErr) {
          console.error("Image upload failed:", storageErr);
          // Continue anyway, image is secondary to the question
        }
      }
      
      // 3. Save to Firestore
      const doubtData = {
        studentId: user?.uid,
        studentName: profile?.name || 'Student',
        question: question.trim(),
        explanation: explanation.trim(),
        imageUrl: imageUrl, 
        subject: result.subject || 'General',
        status: result.isSimple ? 'ai_answered' : 'pending',
        aiAnswer: result.answer,
        confidenceBoost: result.confidenceBoost,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'doubts'), doubtData);
      
      // Update student's confidence score if AI answered
      if (result.isSimple && user) {
        try {
          const studentRef = doc(db, 'users', user.uid);
          const studentSnap = await getDoc(studentRef);
          if (studentSnap.exists()) {
            const currentScore = studentSnap.data().confidenceScore || 50;
            await updateDoc(studentRef, {
              confidenceScore: Math.min(100, currentScore + 5) // +5 for AI help
            });
          }
        } catch (confErr) {
          console.error("Failed to update confidence:", confErr);
        }
      }
      
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard/student');
      }, 3000);
    } catch (err) {
      console.error(err);
      setError("Something went wrong while igniting your spark. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-saas-mesh min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4">
        <AnimatePresence mode="wait">
          {success ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass p-16 rounded-[4rem] text-center shadow-glass border-white/50"
            >
              <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner border border-green-100">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-6">Doubt Ignited!</h2>
              <p className="text-slate-500 text-xl font-medium mb-8 max-w-sm mx-auto">Your journey to mastery just took a giant leap forward. Redirecting...</p>
            </motion.div>
          ) : step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-12"
            >
              <div className="flex items-center gap-6">
                <div className="bg-gradient-to-tr from-brand-blue to-brand-purple p-4 rounded-2xl shadow-lg text-white">
                  <Sparkles className="w-8 h-8" />
                </div>
                <div>
                  <h1 className="text-5xl font-display font-black text-slate-900 tracking-tight">What's on your mind?</h1>
                  <p className="text-slate-500 font-medium text-lg italic mt-1">Fearless curiosity is the superpower of geniuses.</p>
                </div>
              </div>

              <div className="grid lg:grid-cols-5 gap-10">
                <div className="lg:col-span-3 space-y-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Concept or Question</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g., Why do black holes warp time?"
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      className="w-full glass border-white rounded-[2rem] px-8 py-6 text-xl font-black text-slate-900 placeholder:text-slate-300 focus:shadow-xl focus:shadow-blue-50/50 outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Subject Mastery Area</label>
                    <div className="flex flex-wrap gap-2">
                       {['Mathematics', 'Physics', 'Programming', 'Chemistry', 'Biology', 'General'].map((sub) => (
                         <button
                          key={sub}
                          type="button"
                          onClick={() => setQuestion(q => q.includes(`[${sub}]`) ? q : `[${sub}] ${q.replace(/\[.*?\]/, '').trim()}`)}
                          className="px-4 py-2 rounded-xl bg-white/50 border border-slate-100 text-[10px] font-black uppercase tracking-widest hover:border-brand-blue hover:text-brand-blue transition-all"
                         >
                           {sub}
                         </button>
                       ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Context / Thought Process</label>
                    <textarea 
                      placeholder="Tell us what you already know or where you felt the 'spark' fade..."
                      value={explanation}
                      onChange={(e) => setExplanation(e.target.value)}
                      rows={6}
                      className="w-full glass border-white rounded-[2.5rem] px-8 py-8 text-lg font-medium text-slate-700 placeholder:text-slate-300 focus:shadow-xl focus:shadow-blue-50/50 outline-none transition-all resize-none"
                    />
                  </div>
                </div>

                <div className="lg:col-span-2 space-y-8">
                  <div className="glass border-white p-10 rounded-[3.5rem] shadow-glass relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-full -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-700 opacity-50" />
                    <h3 className="text-sm font-black text-slate-900 mb-8 flex items-center gap-2 uppercase tracking-widest leading-none">
                      <ImageIcon className="w-4 h-4 text-brand-blue" /> Attach Proof
                    </h3>
                    
                    {image ? (
                      <div className="relative rounded-[2rem] overflow-hidden shadow-xl border-4 border-white/50">
                        <img src={image} alt="preview" className="w-full h-56 object-cover" />
                        <button 
                          type="button"
                          onClick={() => setImage(null)}
                          className="absolute top-3 right-3 bg-white/90 backdrop-blur text-red-500 p-2.5 rounded-xl shadow-lg hover:bg-red-50 transition-colors"
                        >
                          <X className="w-6 h-6" />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <button 
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="w-full flex items-center justify-between bg-slate-50/50 border border-slate-100 p-6 rounded-2xl font-black text-slate-700 hover:border-brand-blue hover:bg-brand-blue/5 transition-all group/btn"
                        >
                          <div className="flex items-center gap-4">
                            <Camera className="w-6 h-6 text-slate-300 group-hover/btn:text-brand-blue" />
                            <span className="text-sm uppercase tracking-widest">Snap Problem</span>
                          </div>
                          <Target className="w-4 h-4 text-slate-200" />
                        </button>
                        <button 
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="w-full flex items-center justify-between bg-slate-50/50 border border-slate-100 p-6 rounded-2xl font-black text-slate-700 hover:border-brand-blue hover:bg-brand-blue/5 transition-all group/btn"
                        >
                          <div className="flex items-center gap-4">
                            <Upload className="w-6 h-6 text-slate-300 group-hover/btn:text-brand-blue" />
                            <span className="text-sm uppercase tracking-widest">Upload File</span>
                          </div>
                          <Target className="w-4 h-4 text-slate-200" />
                        </button>
                        <input 
                          type="file" 
                          ref={fileInputRef}
                          onChange={handleImageUpload}
                          accept="image/*"
                          className="hidden"
                        />
                      </div>
                    )}
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setStep(2)}
                    disabled={!question.trim()}
                    className="w-full bg-slate-900 text-white py-7 rounded-[2.5rem] font-black text-xl flex items-center justify-center gap-4 hover:shadow-2xl shadow-indigo-100 disabled:opacity-30 transition-all"
                  >
                    Review <ArrowRight className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-10"
            >
              <div className="glass border-white p-16 rounded-[4rem] shadow-glass relative overflow-hidden">
                 <button 
                  onClick={() => setStep(1)}
                  className="mb-12 text-slate-400 font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:text-slate-900 transition-colors"
                 >
                   <ArrowLeft className="w-4 h-4" /> Go Back
                 </button>

                 <div className="space-y-8">
                   <div className="max-w-2xl">
                     <h1 className="text-5xl font-display font-black text-slate-900 mb-8 leading-tight tracking-tight">{question}</h1>
                     <p className="text-xl text-slate-500 font-medium leading-relaxed italic border-l-4 border-slate-100 pl-8">{explanation}</p>
                   </div>

                   {image && (
                     <div className="rounded-[2.5rem] overflow-hidden border-8 border-white/50 shadow-2xl">
                        <img src={image} alt="Doubt Context" className="w-full max-h-[500px] object-contain bg-slate-50/30" />
                     </div>
                   )}

                   <div className="pt-12">
                      <div className="glass border-indigo-100 p-8 rounded-[2.5rem] flex items-start gap-6 bg-indigo-50/20">
                         <div className="bg-brand-purple p-3 rounded-2xl text-white shadow-lg">
                            <Brain className="w-6 h-6" />
                         </div>
                         <div>
                            <h4 className="font-black text-brand-purple text-lg uppercase tracking-tight mb-1">AI Intuition System</h4>
                            <p className="text-slate-500 font-medium leading-relaxed">AskSpark AI will build your intuition instantly. If complexity rises, verified teachers will merge into your flow immediately.</p>
                         </div>
                      </div>
                   </div>

                   <button 
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="w-full bg-gradient-to-r from-brand-blue to-brand-purple text-white py-8 rounded-[2.5rem] font-black text-2xl flex items-center justify-center gap-4 hover:shadow-2xl shadow-blue-200 disabled:opacity-50 transition-all mt-10 active:scale-95"
                   >
                     {submitting ? (
                       <>
                         <Loader2 className="w-10 h-10 animate-spin" /> Igniting...
                       </>
                     ) : (
                       <>
                         Spark My Curiosity <Send className="w-8 h-8" />
                       </>
                     )}
                   </button>

                 {error && (
                   <motion.p 
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     className="text-red-500 text-sm font-bold text-center mt-4 flex items-center justify-center gap-2"
                   >
                     <AlertCircle className="w-4 h-4" /> {error}
                   </motion.p>
                 )}
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}
