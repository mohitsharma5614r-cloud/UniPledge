import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Square, Sparkles, FileText, Download, Copy, CheckCircle2, ChevronLeft, Volume2, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function VoiceToSOP() {
  const navigate = useNavigate();
  const [stage, setStage] = useState<'intro' | 'recording' | 'processing' | 'result'>('intro');
  const [recordingTime, setRecordingTime] = useState(0);
  const [copied, setCopied] = useState(false);

  // Simulated recording timer
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (stage === 'recording') {
      interval = setInterval(() => setRecordingTime((t) => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [stage]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleStopRecording = () => {
    setStage('processing');
    setTimeout(() => {
      setStage('result');
    }, 4000); // Simulate AI processing delay
  };

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sampleSOP = `From the bustling streets of my hometown to the complex algorithms that define modern computing, my journey has been driven by an insatiable curiosity for how technology can solve systemic real-world problems. Growing up in a middle-class family, resources were limited, but the determination to excel was boundless. It was this determination that led me to pursue Computer Science.

During my undergraduate studies, I led a team that developed an AI-driven agricultural prediction model, directly inspired by the challenges farmers in my region face. This project didn't just teach me Python and machine learning—it taught me the profound impact software can have on human lives.

I am applying to your esteemed Master's program because of your pioneering research in applied Artificial Intelligence. The opportunity to work under renowned faculty and collaborate with a diverse cohort is exactly what I need to transition from a student of technology to a leader in innovation.`;

  return (
    <div className="min-h-screen pt-20 px-4 pb-24" style={{ backgroundColor: 'var(--canvas)' }}>
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-[var(--surface-secondary)] transition-colors">
            <ChevronLeft className="w-5 h-5" style={{ color: 'var(--text-primary)' }} />
          </button>
          <div>
            <h1 className="text-2xl font-display font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Volume2 className="w-6 h-6 text-purple-500" />
              AI Voice-to-SOP Generator
            </h1>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Just talk naturally. The AI will write an Ivy-League essay for you.</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          
          {/* Intro Stage */}
          {stage === 'intro' && (
            <motion.div key="intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl p-8 text-center text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Mic className="w-48 h-48" />
              </div>
              <div className="relative z-10">
                <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-md border border-white/20">
                  <Mic className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl font-display font-bold mb-4">Ditch the keyboard.</h2>
                <p className="text-indigo-200 text-lg mb-8 max-w-lg mx-auto">
                  Hit record and speak for 2-3 minutes. Talk about your childhood, your biggest struggles, your projects, and your ultimate dream. Don't worry about grammar—our AI will structure it into a masterpiece.
                </p>
                <button onClick={() => setStage('recording')} className="bg-white text-indigo-900 px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center gap-2 mx-auto shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                  <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                  Start Recording
                </button>
              </div>
            </motion.div>
          )}

          {/* Recording Stage */}
          {stage === 'recording' && (
            <motion.div key="recording" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="rounded-3xl p-10 text-center border-2 border-red-500/30 bg-red-500/5 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-5">
                {[...Array(5)].map((_, i) => (
                  <motion.div key={i} className="absolute border border-red-500 rounded-full"
                    initial={{ width: 100, height: 100, opacity: 1 }} animate={{ width: 800, height: 800, opacity: 0 }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }} />
                ))}
              </div>
              
              <div className="relative z-10">
                <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(239,68,68,0.5)]">
                  <Mic className="w-12 h-12 text-white animate-pulse" />
                </div>
                <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Listening...</h2>
                <p className="text-4xl font-display font-light text-red-500 mb-10 tracking-widest">{formatTime(recordingTime)}</p>
                
                <div className="flex flex-col gap-3 max-w-xs mx-auto">
                  <button onClick={handleStopRecording} className="bg-red-500 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-600 transition-colors">
                    <Square className="w-5 h-5 fill-current" /> Finish Recording
                  </button>
                  <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>We automatically remove "umms", "ahhs", and pauses.</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Processing Stage */}
          {stage === 'processing' && (
            <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="rounded-3xl p-12 text-center" style={{ backgroundColor: 'var(--surface)', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <div className="relative w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-0 border-4 border-indigo-100 rounded-full" />
                <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-10 h-10 text-indigo-500 animate-pulse" />
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Crafting your masterpiece...</h2>
              <div className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>✓ Transcribing native audio...</motion.p>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>✓ Identifying key life events & achievements...</motion.p>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}>✓ Applying Stanford/MIT storytelling structures...</motion.p>
              </div>
            </motion.div>
          )}

          {/* Result Stage */}
          {stage === 'result' && (
            <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              
              <div className="flex items-center justify-between p-4 rounded-xl" style={{ backgroundColor: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  <div>
                    <h3 className="font-bold text-emerald-700 dark:text-emerald-400">SOP Generated Successfully</h3>
                    <p className="text-xs text-emerald-600 dark:text-emerald-500">Your 2m 14s recording was converted into a 300-word draft.</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border overflow-hidden shadow-sm" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
                <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-secondary)' }}>
                  <h3 className="font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                    <FileText className="w-4 h-4 text-purple-500" /> Statement of Purpose Draft 1
                  </h3>
                  <div className="flex items-center gap-2">
                    <button onClick={handleCopy} className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                      {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                    <button className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                      <Download className="w-4 h-4" /> PDF
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <textarea 
                    className="w-full h-80 bg-transparent resize-none outline-none leading-relaxed"
                    style={{ color: 'var(--text-primary)' }}
                    defaultValue={sampleSOP}
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button onClick={() => { setStage('intro'); setRecordingTime(0); }} className="flex-1 py-4 rounded-xl font-bold border" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                  Start Over
                </button>
                <Link to="/counselor" className="flex-1 py-4 rounded-xl font-bold text-center text-white bg-indigo-600 hover:bg-indigo-700 transition-colors">
                  Ask AI to refine this
                </Link>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
