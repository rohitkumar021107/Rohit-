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
    <div className="max-w-4xl mx-auto px-4 py-12">
      <AnimatePresence mode="wait">
        {success ? (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-16 rounded-[3rem] text-center shadow-2xl border border-green-100"
          >
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
              <CheckCircle className="w-12 h-12" />
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Doubt Submitted!</h2>
            <p className="text-slate-600 text-lg mb-8">Your curiosity just moved the world. Redirecting you to see the answer...</p>
          </motion.div>
        ) : step === 1 ? (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-3 rounded-2xl shadow-lg shadow-blue-200">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-slate-900">What's on your mind?</h1>
                <p className="text-slate-500 font-medium">Ask anything. No question is too small to build confidence.</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3 space-y-6">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] px-1">Your Question</label>
                  <input 
                    type="text"
                    required
                    placeholder="e.g., Why is the sky blue? or How to solve x^2 = 4?"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    className="w-full bg-white border-2 border-slate-100 rounded-[2rem] px-8 py-5 text-xl font-medium focus:border-blue-600 focus:shadow-xl focus:shadow-blue-50/50 outline-none transition-all placeholder:text-slate-300"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] px-1">Deep Explanation (Context)</label>
                  <textarea 
                    placeholder="Provide context or what you've tried so far..."
                    value={explanation}
                    onChange={(e) => setExplanation(e.target.value)}
                    rows={6}
                    className="w-full bg-white border-2 border-slate-100 rounded-[2.5rem] px-8 py-6 text-xl font-medium focus:border-blue-600 focus:shadow-xl focus:shadow-blue-50/50 outline-none transition-all resize-none placeholder:text-slate-300"
                  />
                </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-50 p-8 rounded-[3rem] border border-slate-100">
                  <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-blue-600" /> Visual Context
                  </h3>
                  
                  {image ? (
                    <div className="relative rounded-2xl overflow-hidden shadow-md">
                      <img src={image} alt="preview" className="w-full h-48 object-cover" />
                      <button 
                        type="button"
                        onClick={() => setImage(null)}
                        className="absolute top-2 right-2 bg-white/90 backdrop-blur text-red-600 p-2 rounded-xl shadow-lg hover:bg-red-50 transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <button 
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full flex items-center justify-between bg-white border-2 border-slate-100 p-5 rounded-2xl font-bold text-slate-700 hover:border-blue-200 hover:bg-blue-50/30 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <Camera className="w-5 h-5 text-slate-400 group-hover:text-blue-500" />
                          Capture Image
                        </div>
                        <Target className="w-4 h-4 text-slate-300" />
                      </button>
                      <button 
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full flex items-center justify-between bg-white border-2 border-slate-100 p-5 rounded-2xl font-bold text-slate-700 hover:border-blue-200 hover:bg-blue-50/30 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <Upload className="w-5 h-5 text-slate-400 group-hover:text-blue-500" />
                          Upload File
                        </div>
                        <Target className="w-4 h-4 text-slate-300" />
                      </button>
                      <input 
                        type="file" 
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                        accept="image/*"
                        className="hidden"
                      />
                      <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest mt-4">Max 5MB • JPG/PNG</p>
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => setStep(2)}
                  disabled={!question.trim()}
                  className="w-full bg-slate-900 text-white py-6 rounded-3xl font-bold text-xl flex items-center justify-center gap-3 hover:bg-slate-800 disabled:opacity-50 transition-all shadow-xl shadow-slate-200 active:scale-[0.98]"
                >
                  Review Doubt <ArrowRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -translate-y-1/2 translate-x-1/2 -z-10 blur-3xl opacity-50" />
               
               <button 
                onClick={() => setStep(1)}
                className="mb-8 text-slate-400 font-bold flex items-center gap-2 hover:text-slate-900 transition-colors"
               >
                 <ArrowLeft className="w-5 h-5" /> Back to Edit
               </button>

               <div className="space-y-6">
                 <div>
                   <h1 className="text-4xl font-bold text-slate-900 mb-4">{question}</h1>
                   <p className="text-xl text-slate-600 leading-relaxed">{explanation}</p>
                 </div>

                 {image && (
                   <div className="rounded-[2rem] overflow-hidden border-4 border-slate-50 shadow-lg">
                      <img src={image} alt="Doubt Context" className="w-full max-h-[400px] object-contain bg-slate-50" />
                   </div>
                 )}

                 <div className="pt-8 border-t border-slate-100">
                    <div className="bg-indigo-50 p-6 rounded-[2rem] flex items-start gap-4">
                       <div className="bg-indigo-600 p-2 rounded-xl text-white">
                          <Brain className="w-5 h-5" />
                       </div>
                       <div>
                          <h4 className="font-bold text-indigo-900 mb-1">AI Support Active</h4>
                          <p className="text-indigo-600 text-sm">AskSpark AI will attempt to answer instantly. If it's too complex, a verified teacher will be notified immediately.</p>
                       </div>
                    </div>
                 </div>

                 <button 
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="w-full bg-blue-600 text-white py-6 rounded-3xl font-bold text-2xl flex items-center justify-center gap-3 hover:bg-blue-700 disabled:opacity-50 transition-all shadow-xl shadow-blue-200 mt-8"
                 >
                   {submitting ? (
                     <>
                       <Loader2 className="w-8 h-8 animate-spin" /> Igniting Spark...
                     </>
                   ) : (
                     <>
                       Spark My Curiosity <Send className="w-6 h-6" />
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
  );
}
