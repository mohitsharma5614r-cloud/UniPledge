import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Square, ShieldAlert, Sparkles, ChevronRight, AlertCircle, CheckCircle2, RefreshCw, ChevronLeft, Volume2, Globe } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const questions = [
  {
    id: 1,
    question: "Why did you choose this specific university over others in the US?",
    intent: "Checking if you did real research or just applied blindly.",
    badKeywords: ["good ranking", "nice campus", "weather", "friends are there"],
    goodKeywords: ["curriculum", "professor", "research lab", "specific course modules"]
  },
  {
    id: 2,
    question: "Who is sponsoring your education and what do they do?",
    intent: "Verifying you have liquid funds and aren't going to work illegally.",
    badKeywords: ["I will work", "uncle", "friends", "taking loan later"],
    goodKeywords: ["parents", "savings", "approved education loan", "liquid assets"]
  },
  {
    id: 3,
    question: "What are your plans after graduation?",
    intent: "Testing for immigrant intent. You MUST prove you will return home.",
    badKeywords: ["H1B", "settle", "find a job there", "startup in US"],
    goodKeywords: ["return to my country", "specific company back home", "family business", "contribute to local economy"]
  }
];

export default function VisaSimulator() {
  const navigate = useNavigate();
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [stage, setStage] = useState<'idle' | 'recording' | 'analyzing' | 'feedback'>('idle');
  const [recordingTime, setRecordingTime] = useState(0);

  const currentQ = questions[currentQIndex];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (stage === 'recording') {
      interval = setInterval(() => setRecordingTime((t) => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [stage]);

  const handleStartRecording = () => {
    setStage('recording');
    setRecordingTime(0);
  };

  const handleStopRecording = () => {
    setStage('analyzing');
    setTimeout(() => {
      setStage('feedback');
    }, 2500);
  };

  const handleNext = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
      setStage('idle');
    } else {
      // Finished
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen pt-20 px-4 pb-24" style={{ backgroundColor: 'var(--canvas)' }}>
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-[var(--surface-secondary)] transition-colors">
              <ChevronLeft className="w-5 h-5" style={{ color: 'var(--text-primary)' }} />
            </button>
            <div>
              <h1 className="text-xl md:text-2xl font-display font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                <ShieldAlert className="w-6 h-6 text-blue-500" />
                Visa Mock Interview
              </h1>
              <p className="text-xs md:text-sm" style={{ color: 'var(--text-secondary)' }}>F-1 US Student Visa Simulator</p>
            </div>
          </div>
          <div className="flex gap-1">
            {questions.map((_, i) => (
              <div key={i} className="w-8 h-1.5 rounded-full" style={{ backgroundColor: i <= currentQIndex ? 'var(--primary-color)' : 'var(--border)' }} />
            ))}
          </div>
        </div>

        {/* The Interviewer UI */}
        <div className="rounded-3xl p-6 md:p-10 text-center relative overflow-hidden mb-6 shadow-xl" style={{ backgroundColor: 'var(--surface)' }}>
          <div className="absolute top-0 right-0 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-red-500 bg-red-50 dark:bg-red-950/30 px-3 py-1.5 rounded-full border border-red-100 dark:border-red-900/50">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Recording Session
            </div>
          </div>
          
          <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center mx-auto mb-6">
            <Globe className="w-10 h-10 text-blue-600 dark:text-blue-400" />
          </div>
          
          <h2 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--text-tertiary)' }}>Visa Officer Asks:</h2>
          <p className="text-2xl md:text-3xl font-display font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
            "{currentQ.question}"
          </p>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-400 border border-amber-100 dark:border-amber-900/50">
            <AlertCircle className="w-4 h-4" />
            Officer Intent: {currentQ.intent}
          </div>
        </div>

        {/* Interaction Area */}
        <AnimatePresence mode="wait">
          
          {stage === 'idle' && (
            <motion.div key="idle" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center p-8">
              <button 
                onClick={handleStartRecording}
                className="w-24 h-24 rounded-full bg-indigo-600 hover:bg-indigo-700 transition-transform hover:scale-105 flex flex-col items-center justify-center gap-2 text-white shadow-[0_0_30px_rgba(79,70,229,0.3)] mb-4"
              >
                <Mic className="w-8 h-8" />
              </button>
              <p className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>Tap to Answer</p>
              <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Speak clearly. Keep it under 30 seconds.</p>
            </motion.div>
          )}

          {stage === 'recording' && (
            <motion.div key="recording" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center p-8 relative">
              <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                {[...Array(3)].map((_, i) => (
                  <motion.div key={i} className="absolute border border-red-500 rounded-full"
                    initial={{ width: 80, height: 80, opacity: 1 }} animate={{ width: 300, height: 300, opacity: 0 }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }} />
                ))}
              </div>
              
              <button 
                onClick={handleStopRecording}
                className="w-24 h-24 rounded-full bg-red-500 hover:bg-red-600 transition-transform hover:scale-105 flex flex-col items-center justify-center text-white shadow-[0_0_30px_rgba(239,68,68,0.4)] mb-4 z-10"
              >
                <Square className="w-6 h-6 fill-current" />
              </button>
              <p className="text-2xl font-display font-bold text-red-500 mb-2">0:0{recordingTime}</p>
              <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Tap to stop</p>
            </motion.div>
          )}

          {stage === 'analyzing' && (
            <motion.div key="analyzing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center p-12 text-center">
              <div className="relative w-20 h-20 mb-6">
                <div className="absolute inset-0 border-4 rounded-full border-t-[var(--primary-color)] border-r-transparent border-b-[var(--primary-color)] border-l-transparent animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-[var(--primary-color)] animate-pulse" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Analyzing your response...</h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Checking for red flags and confidence level</p>
            </motion.div>
          )}

          {stage === 'feedback' && (
            <motion.div key="feedback" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="space-y-4">
              
              <div className="p-6 rounded-2xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-red-600 dark:text-red-400 mb-1">Warning: Immigrant Intent Detected</h3>
                    <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                      You said: <span className="italic text-red-600 dark:text-red-400">"...and then I plan to work there to pay off the loan."</span>
                    </p>
                    <p className="text-sm mt-2 font-medium" style={{ color: 'var(--text-secondary)' }}>
                      This is an instant rejection. Never mention working or staying in the US.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800">
                  <p className="text-xs uppercase font-bold text-emerald-800 dark:text-emerald-500 mb-2">How to answer instead:</p>
                  <p className="text-sm text-emerald-900 dark:text-emerald-300">
                    "I chose this university because Professor X's lab aligns perfectly with my research in AI. After completing my degree, I plan to return to India and join TCS as a Lead Machine Learning Engineer."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStage('idle')} className="flex-1 py-4 rounded-xl font-bold border transition-colors hover:bg-[var(--surface-secondary)] flex items-center justify-center gap-2" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                  <RefreshCw className="w-4 h-4" /> Try Again
                </button>
                <button onClick={handleNext} className="flex-1 py-4 rounded-xl font-bold transition-transform hover:scale-[1.02] flex items-center justify-center gap-2" style={{ backgroundColor: 'var(--cta)', color: 'var(--text-primary)' }}>
                  {currentQIndex < questions.length - 1 ? 'Next Question' : 'Finish Session'} <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </div>
    </div>
  );
}

// Needed to fix an import I missed
import { AlertTriangle } from 'lucide-react';
