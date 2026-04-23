import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, onSnapshot, updateDoc, serverTimestamp, getDoc, collection, query, where, orderBy, addDoc, limit } from 'firebase/firestore';
import { ref, uploadString, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { 
  ArrowLeft, Brain, User, Send, CheckCircle, Clock, 
  Image as ImageIcon, Camera, Loader2, Sparkles, X, 
  BookOpen, Trophy, ArrowRight, AlertCircle, Star,
  Play, Film, Sparkle
} from 'lucide-react';

// Spark Vision: AI Video Generation Component
function SparkVisionSection({ doubt }: { doubt: any }) {
  const [generating, setGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'generating' | 'finalizing'>('idle');

  const generateVideo = async () => {
    setGenerating(true);
    setStatus('analyzing');
    
    // In a real scenario, we would send doubt.question and doubt.subject to the Veo API
    console.log(`Generating video for: ${doubt.question} (Subject: ${doubt.subject})`);
    
    // Simulate Veo generation lifecycle
    setTimeout(() => setStatus('generating'), 3000);
    setTimeout(() => setStatus('finalizing'), 7000);
    setTimeout(() => {
      setGenerating(false);
      setVideoUrl('https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4'); 
      setStatus('idle');
    }, 10000);
  };

  return (
    <div className="relative">
      <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-blue-500 border-4 border-white shadow-lg z-10" />
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/2 group-hover:opacity-30 transition-opacity" />
        
        <div className="flex items-center justify-between mb-8">
           <div className="flex items-center gap-4">
              <div className="bg-blue-600 p-3 rounded-2xl shadow-xl shadow-blue-900/40">
                 <Film className="w-6 h-6 text-white" />
              </div>
              <div>
                 <h4 className="font-black text-xl tracking-tight">Teacher's Spark Vision <span className="text-[10px] bg-blue-500/20 px-2 py-0.5 rounded-full border border-blue-500/30 ml-2">Veo Powered</span></h4>
                 <p className="text-blue-300 text-[10px] font-black uppercase tracking-widest leading-none mt-1">Generate visual resources for the student</p>
              </div>
           </div>
        </div>

        {!videoUrl ? (
          <div className="text-center py-12 bg-white/5 rounded-[2rem] border border-white/10 border-dashed">
            {generating ? (
              <div className="space-y-6">
                 <div className="relative inline-block">
                    <Loader2 className="w-16 h-16 text-blue-500 animate-spin" />
                    <Sparkles className="w-6 h-6 text-blue-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                 </div>
                 <div className="space-y-2 px-6">
                    <p className="text-xl font-bold tracking-tight capitalize">{status} video for "{doubt.subject}"...</p>
                    <p className="text-blue-300/60 text-[10px] font-black uppercase tracking-widest animate-pulse max-w-md mx-auto">
                      Processing: {doubt.question.slice(0, 100)}{doubt.question.length > 100 ? '...' : ''}
                    </p>
                 </div>
              </div>
            ) : (
              <>
                <div className="bg-blue-600/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                   <Play className="w-10 h-10 text-blue-400" />
                </div>
                <h5 className="text-xl font-bold mb-3 tracking-tight">Generate Video Resource</h5>
                <p className="text-slate-400 font-medium max-w-sm mx-auto text-sm mb-8 leading-relaxed">
                  Synthesize a cinematic explanation for <strong>{doubt.subject}</strong> based on this student's specific doubt.
                </p>
                <button 
                  onClick={generateVideo}
                  className="bg-white text-slate-900 px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-95"
                >
                  Generate with Veo
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="space-y-6">
             <div className="rounded-[2.5rem] overflow-hidden border border-white/10 shadow-3xl bg-black aspect-video relative group/vid">
                <video 
                  src={videoUrl} 
                  controls 
                  autoPlay
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute top-6 right-6 bg-slate-900/60 backdrop-blur-md px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/10">
                   Veo Visual Asset
                </div>
             </div>
             <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex items-start gap-4">
                <div className="p-2 bg-blue-600/20 rounded-lg">
                   <Sparkles className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-1">Generated Context</p>
                  <p className="text-sm font-medium leading-relaxed opacity-80 text-blue-50">
                    Calculated for: <span className="text-white italic">{doubt.question.slice(0, 80)}...</span>
                  </p>
                </div>
             </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

// Feedback loop for AI
function FeedbackForm({ doubtId, responseId, type, onSubmitted }: { doubtId: string, responseId: string, type: 'ai' | 'teacher', onSubmitted?: () => void }) {
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [existingFeedback, setExistingFeedback] = useState<any>(null);

  useEffect(() => {
    if (!user || !responseId) return;
    
    // Check if user already gave feedback
    const q = query(
      collection(db, 'feedback'),
      where('responseId', '==', responseId),
      where('userId', '==', user.uid),
      limit(1)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        setExistingFeedback(snapshot.docs[0].data());
        setSubmitted(true);
      }
    });

    return unsubscribe;
  }, [user, responseId]);

  const handleSubmit = async () => {
    if (rating === 0 || submitting || !user) return;
    setSubmitting(true);
    try {
      await addDoc(collection(db, 'feedback'), {
        doubtId,
        responseId,
        type,
        userId: user.uid,
        userName: user.displayName || 'Student',
        rating,
        comment,
        createdAt: serverTimestamp()
      });
      setSubmitted(true);
      if (onSubmitted) onSubmitted();
    } catch (err) {
      console.error("Feedback failed", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-50/50 border border-slate-100 rounded-3xl p-6"
      >
        <div className="flex items-center justify-between mb-3">
           <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star 
                    key={s} 
                    className={`w-3 h-3 ${s <= (existingFeedback?.rating || rating) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'}`} 
                  />
                ))}
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Your Feedback</span>
           </div>
           <CheckCircle className="w-4 h-4 text-green-500" />
        </div>
        {existingFeedback?.comment || comment ? (
           <p className="text-xs text-slate-500 font-medium italic leading-relaxed">
             "{existingFeedback?.comment || comment}"
           </p>
        ) : (
          <p className="text-xs text-slate-400 font-medium">You rated this response {existingFeedback?.rating || rating} stars.</p>
        )}
      </motion.div>
    );
  }

  return (
    <div className="mt-6 pt-6 border-t border-slate-50">
      <div className="flex items-center justify-between mb-4">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Rate this resolution</p>
        {rating > 0 && <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{rating} Stars</span>}
      </div>
      <div className="flex flex-col gap-5">
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              className="focus:outline-none transition-all active:scale-125 hover:-translate-y-1"
            >
              <Star 
                className={`w-8 h-8 transition-all duration-300 ${
                  (hover || rating) >= star 
                    ? 'fill-yellow-400 text-yellow-400 scale-110 drop-shadow-[0_0_12px_rgba(250,204,21,0.3)]' 
                    : 'text-slate-200 stroke-[1.5]'
                }`} 
              />
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <input
            placeholder="Share your thoughts on this explaination..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="flex-1 bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-medium outline-none focus:border-blue-500 transition-all text-slate-700"
          />
          <button
            onClick={handleSubmit}
            disabled={rating === 0 || submitting}
            className="bg-slate-900 hover:bg-blue-600 text-white px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest disabled:opacity-20 transition-all shadow-xl active:scale-95"
          >
            {submitting ? '...' : 'Submit'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DoubtDetail() {
  const { id } = useParams();
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  
  const [doubt, setDoubt] = useState<any>(null);
  const [answers, setAnswers] = useState<any[]>([]);
  const [teacherAnswer, setTeacherAnswer] = useState('');
  const [answerImage, setAnswerImage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!id) return;
    
    // Listen to doubt updates
    const unsubscribeDoubt = onSnapshot(doc(db, 'doubts', id), (doc) => {
      if (doc.exists()) {
        setDoubt({ id: doc.id, ...doc.data() });
      }
      setLoading(false);
    });

    // Listen to answers
    const q = query(
      collection(db, 'answers'), 
      where('doubtId', '==', id), 
      orderBy('createdAt', 'asc')
    );
    
    const unsubscribeAnswers = onSnapshot(q, (snapshot) => {
      setAnswers(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => {
      unsubscribeDoubt();
      unsubscribeAnswers();
    };
  }, [id]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAnswerImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTeacherSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherAnswer.trim() || submitting || !id) return;

    setSubmitting(true);
    setError(null);
    setSuccess(false);
    try {
      let imageUrl = null;
      if (answerImage) {
        const storageRef = ref(storage, `answers/${user?.uid}/${Date.now()}.jpg`);
        await uploadString(storageRef, answerImage, 'data_url');
        imageUrl = await getDownloadURL(storageRef);
      }

      // 1. Create entry in answers collection
      await addDoc(collection(db, 'answers'), {
        doubtId: id,
        teacherId: user?.uid,
        teacherName: profile?.name || 'Teacher',
        answerText: teacherAnswer.trim(),
        imageUrl: imageUrl,
        createdAt: serverTimestamp()
      });

      // 2. Update doubt status
      await updateDoc(doc(db, 'doubts', id), {
        status: 'answered',
        updatedAt: serverTimestamp()
      });

      // Update student's confidence score
      if (doubt.studentId) {
        const studentRef = doc(db, 'users', doubt.studentId);
        const studentSnap = await getDoc(studentRef);
        if (studentSnap.exists()) {
          const currentScore = studentSnap.data().confidenceScore || 50;
          await updateDoc(studentRef, {
            confidenceScore: Math.min(100, currentScore + 10)
          });
        }
      }

      // Update teacher stats
      const teacherRef = doc(db, 'users', user?.uid as string);
      const teacherSnap = await getDoc(teacherRef);
      if (teacherSnap.exists()) {
        const currentCount = teacherSnap.data().doubtsCount || 0;
        await updateDoc(teacherRef, {
          doubtsCount: currentCount + 1
        });
      }

      setTeacherAnswer('');
      setAnswerImage(null);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error(err);
      setError('Failed to submit solution. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (!doubt) return <div className="p-20 text-center text-slate-400 font-bold">Doubt not found.</div>;

  const isTeacher = profile?.role === 'teacher';

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-12">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors group px-4 py-2 font-bold"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Back
        </button>
        <div className="bg-slate-50 px-6 py-2 rounded-full border border-slate-100 flex items-center gap-2">
           <button 
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert("Copied link to clipboard!");
            }}
            className="text-[10px] font-black text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest px-2"
           >
             Share Discovery
           </button>
           <span className="text-xs font-black text-slate-200">|</span>
           <span className="text-xs font-black text-slate-400 uppercase tracking-widest">ID: {id?.slice(0, 8)}</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          {/* Main Doubt Content */}
          <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-2xl shadow-slate-100 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-[3rem] -z-10 blur-2xl opacity-50" />
             
             <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-bold text-xl">
                   {doubt.studentName.charAt(0)}
                </div>
                <div>
                   <h3 className="font-bold text-slate-900">{doubt.studentName}</h3>
                   <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest leading-none">
                      {doubt.subject || 'General'} • {doubt.createdAt?.seconds ? new Date(doubt.createdAt.seconds * 1000).toLocaleDateString() : 'Just now'}
                   </p>
                </div>
             </div>

             <h1 className="text-3xl font-bold text-slate-900 mb-6 leading-tight">{doubt.question}</h1>
             <div className="prose prose-slate max-w-none text-slate-600 text-lg leading-relaxed mb-8">
               <ReactMarkdown>{doubt.explanation}</ReactMarkdown>
             </div>

             {doubt.imageUrl && (
               <div className="rounded-[2.5rem] overflow-hidden border-4 border-slate-50 shadow-inner p-4 bg-slate-50 group">
                  <img 
                    src={doubt.imageUrl} 
                    alt="attachment" 
                    className="w-full h-auto max-h-[600px] object-contain rounded-2xl transition-transform duration-500 group-hover:scale-[1.01]" 
                  />
               </div>
             )}
          </div>

          {/* Solution Path */}
          <div className="relative pl-8 border-l-2 border-slate-100 space-y-10">
             {/* AI Section */}
             {doubt.aiAnswer && (
               <div className="relative">
                  <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-indigo-600 border-4 border-white shadow-lg" />
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-indigo-600 rounded-[2.5rem] p-10 text-white shadow-xl shadow-indigo-100"
                  >
                     <div className="flex items-center gap-3 mb-6">
                        <div className="bg-white/20 p-2 rounded-xl">
                           <Brain className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-xl">AskSpark AI Insight</h4>
                          <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest">Instant Resolution</p>
                        </div>
                     </div>
                     <div className="prose prose-invert max-w-none prose-p:text-indigo-50 prose-strong:text-white prose-li:text-indigo-50">
                        <ReactMarkdown>{doubt.aiAnswer}</ReactMarkdown>
                     </div>
                     {doubt.confidenceBoost && (
                       <div className="mt-8 pt-8 border-t border-white/10 flex items-start gap-3 italic text-indigo-100">
                          <Sparkles className="w-5 h-5 text-indigo-300" />
                          <p className="text-sm">"{doubt.confidenceBoost}"</p>
                       </div>
                     )}
                     
                     {!isTeacher && (
                       <FeedbackForm doubtId={id!} responseId="ai" type="ai" />
                     )}
                  </motion.div>
               </div>
             )}

              {/* Spark Vision (AI Video Generation) powered by Veo - Teacher Only Tool */}
              {isTeacher && <SparkVisionSection doubt={doubt} />}

              {/* Teacher Solutions */}
             {answers.map((ans, idx) => (
               <div className="relative" key={ans.id}>
                  <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-green-500 border-4 border-white shadow-lg" />
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-xl"
                  >
                     <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                           <div className="bg-green-100 p-2.5 rounded-xl text-green-600">
                              <CheckCircle className="w-6 h-6" />
                           </div>
                           <div>
                             <h4 className="font-bold text-slate-900">Teacher's Solution</h4>
                             <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest leading-none">
                                By {ans.teacherName} • {ans.createdAt?.seconds ? new Date(ans.createdAt.seconds * 1000).toLocaleDateString() : 'Just now'}
                             </p>
                           </div>
                        </div>
                        <span className="text-[10px] bg-green-50 text-green-600 px-3 py-1 rounded-full font-black uppercase tracking-widest border border-green-100">Validated</span>
                     </div>

                     <div className="prose prose-slate max-w-none mb-6">
                        <ReactMarkdown>{ans.answerText}</ReactMarkdown>
                     </div>

                     {ans.imageUrl && (
                        <div className="rounded-2xl overflow-hidden border border-slate-100 bg-slate-50">
                           <img src={ans.imageUrl} alt="Teacher Attachment" className="w-full max-h-[400px] object-contain" />
                        </div>
                     )}

                     {!isTeacher && (
                       <div className="border-t border-slate-50 mt-6 pt-6">
                          <FeedbackForm doubtId={id!} responseId={ans.id} type="teacher" />
                       </div>
                     )}
                  </motion.div>
               </div>
             ))}

             {/* Pending Status */}
             {doubt.status === 'pending' && (
               <div className="relative">
                  <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-orange-400 border-4 border-white animate-pulse shadow-lg" />
                  <div className="bg-orange-50 rounded-[2rem] p-8 border border-orange-100 border-dashed">
                     <div className="flex items-center gap-4 text-orange-700">
                        <Clock className="w-6 h-6" />
                        <p className="font-bold">A verified teacher is reviewing this doubt. Stay curious!</p>
                     </div>
                  </div>
               </div>
             )}
          </div>
        </div>

        {/* Sidebar: Teacher Input or Progress stats */}
        <div className="lg:col-span-4 space-y-8">
           {isTeacher ? (
             <div className="bg-white p-8 rounded-[3rem] border-2 border-blue-100 shadow-2xl shadow-blue-50 sticky top-24">
                <div className="flex items-center gap-3 mb-8">
                   <div className="bg-blue-600 p-2.5 rounded-2xl text-white">
                      <Send className="w-5 h-5" />
                   </div>
                   <h3 className="font-bold text-xl text-slate-900">Your Answer</h3>
                </div>

                <form onSubmit={handleTeacherSubmit} className="space-y-6">
                   <AnimatePresence>
                     {success && (
                       <motion.div 
                         initial={{ opacity: 0, height: 0 }}
                         animate={{ opacity: 1, height: 'auto' }}
                         exit={{ opacity: 0, height: 0 }}
                         className="bg-green-50 border border-green-100 p-4 rounded-2xl flex items-center gap-3 text-green-600 font-bold text-sm overflow-hidden"
                       >
                          <CheckCircle className="w-5 h-5 flex-shrink-0" /> Solution submitted successfully!
                       </motion.div>
                     )}
                     {error && (
                       <motion.div 
                         initial={{ opacity: 0, height: 0 }}
                         animate={{ opacity: 1, height: 'auto' }}
                         exit={{ opacity: 0, height: 0 }}
                         className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-center gap-3 text-red-600 font-bold text-sm overflow-hidden"
                       >
                          <AlertCircle className="w-5 h-5 flex-shrink-0" /> {error}
                       </motion.div>
                     )}
                   </AnimatePresence>

                   <textarea
                    required
                    placeholder="Provide a deep explanation... Use markdown for structure."
                    value={teacherAnswer}
                    onChange={(e) => setTeacherAnswer(e.target.value)}
                    rows={8}
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-[2rem] px-6 py-6 text-lg focus:border-blue-500 outline-none transition-all resize-none font-medium text-slate-700"
                   />

                   {answerImage && (
                     <div className="relative rounded-2xl overflow-hidden border-2 border-blue-200">
                        <img src={answerImage} alt="preview" className="w-full h-32 object-cover" />
                        <button type="button" onClick={() => setAnswerImage(null)} className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-lg shadow-lg">
                           <X className="w-4 h-4" />
                        </button>
                     </div>
                   )}

                   <div className="flex items-center gap-3">
                      <button 
                        type="button" 
                        onClick={() => fileInputRef.current?.click()}
                        className="p-4 bg-slate-100 rounded-2xl text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-all border border-slate-100 flex-1 flex justify-center"
                      >
                         <Camera className="w-6 h-6" />
                      </button>
                      <button 
                        type="button" 
                        onClick={() => fileInputRef.current?.click()}
                        className="p-4 bg-slate-100 rounded-2xl text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-all border border-slate-100 flex-1 flex justify-center"
                      >
                         <ImageIcon className="w-6 h-6" />
                      </button>
                      <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                   </div>

                   <button
                    disabled={submitting || !teacherAnswer.trim()}
                    className="w-full bg-slate-900 text-white py-5 rounded-[2rem] font-bold text-xl flex items-center justify-center gap-3 hover:bg-blue-600 disabled:opacity-50 transition-all shadow-xl active:scale-[0.98]"
                   >
                     {submitting ? (
                        <>
                          <Loader2 className="w-6 h-6 animate-spin" /> Igniting...
                        </>
                     ) : (
                        <>
                          Submit Solution <ArrowRight className="w-5 h-5" />
                        </>
                     )}
                   </button>
                </form>
             </div>
           ) : (
             <div className="space-y-8 sticky top-24">
                <div className="bg-gradient-to-tr from-blue-600 to-indigo-700 p-10 rounded-[3.5rem] text-white shadow-2xl shadow-blue-200">
                   <Trophy className="w-12 h-12 mb-6 text-blue-300" />
                   <h3 className="text-2xl font-black mb-2">Build Mastery</h3>
                   <p className="text-blue-100 leading-relaxed mb-8 opacity-80">Every doubt you clear represents a barrier removed from your learning journey.</p>
                   <div className="bg-white/10 p-6 rounded-[2rem] border border-white/5 backdrop-blur-sm">
                      <div className="flex items-center justify-between mb-4">
                         <span className="text-xs font-bold uppercase tracking-widest">Confidence Progress</span>
                         <span className="text-xl font-black">{profile?.confidenceScore || 50}%</span>
                      </div>
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                         <div className="h-full bg-white transition-all duration-1000" style={{ width: `${profile?.confidenceScore || 50}%` }} />
                      </div>
                   </div>
                </div>

                <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-lg">
                   <h4 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-blue-600" /> Topic Highlights
                   </h4>
                   <div className="flex flex-wrap gap-2">
                      <span className="bg-slate-50 text-slate-500 px-4 py-2 rounded-xl text-xs font-bold border border-slate-100">{doubt.subject || 'General'}</span>
                      <span className="bg-slate-50 text-slate-500 px-4 py-2 rounded-xl text-xs font-bold border border-slate-100">Foundational</span>
                      <span className="bg-slate-50 text-slate-500 px-4 py-2 rounded-xl text-xs font-bold border border-slate-100">Concept Clear</span>
                   </div>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
