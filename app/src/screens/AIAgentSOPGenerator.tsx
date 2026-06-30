import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ShieldCheck, FileCheck, FileText, CheckCircle2, DollarSign, Key, Plane, Compass, ChevronRight, Copy } from 'lucide-react';
import { universities } from '@/data/universities';
import { useUnlock } from '@/context/UnlockContext';
import { generateConsultantReport } from '@/lib/gemini';
import type { ConsultantResponse, ConsultantData } from '@/lib/gemini';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';

export default function AIAgentSOPGenerator() {
  const { isUnlocked } = useUnlock();
  const { user } = useAuth();
  
  // Settings / Key
  const [apiKey, setApiKey] = useState(() => import.meta.env.VITE_GEMINI_API_KEY || localStorage.getItem('GEMINI_API_KEY') || '');
  
  // Step State
  const [hasPaid, setHasPaid] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [stage, setStage] = useState<'input' | 'processing' | 'result'>('input');
  const [processingMsg, setProcessingMsg] = useState('Initializing Proprietary Engine...');
  const [activeTab, setActiveTab] = useState<'roadmap' | 'sop' | 'finance' | 'visa'>('roadmap');
  
  // Form Data
  const [backgroundInfo, setBackgroundInfo] = useState('');
  const [missingDocs, setMissingDocs] = useState('');
  const [selectedUniId, setSelectedUniId] = useState<string>('');
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [budget, setBudget] = useState('');

  // Result State
  const [report, setReport] = useState<ConsultantResponse | null>(null);
  const [loading, setLoading] = useState(false);

  // Derived state
  const selectedUni = universities.find(u => u.id === selectedUniId);
  const availableCourses = selectedUni?.programs || [];
  const selectedCourse = availableCourses.find(c => c.id === selectedCourseId);

  useEffect(() => {
    if (apiKey) localStorage.setItem('GEMINI_API_KEY', apiKey);
  }, [apiKey]);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    setLoading(true);
    try {
      const res = await loadRazorpayScript();
      if (!res) {
        alert('Razorpay SDK failed to load. Check your connection.');
        setLoading(false);
        return;
      }

      // Create Order on Backend
      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: 49 }),
      });
      
      const order = await orderRes.json();
      if (order.error) throw new Error(order.error);

      // Initialize Razorpay Checkout
      const options = {
        key: 'rzp_live_T7rmuwdwt0lDOF',
        amount: order.amount,
        currency: order.currency,
        name: 'UniPledge',
        description: 'AI Strategy Report',
        order_id: order.id,
        handler: async function (response: any) {
          try {
            const verifyRes = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyData.status === 'ok') {
              setHasPaid(true);
            } else {
              alert('Payment verification failed.');
            }
          } catch (err) {
            console.error('Verify error', err);
            alert('Error verifying payment.');
          }
        },
        prefill: {
          name: 'Executive Client',
          email: 'client@example.com',
          contact: '9999999999',
        },
        theme: {
          color: '#0f172a',
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', function (response: any) {
        alert(`Payment Failed: ${response.error.description}`);
      });
      rzp.open();
    } catch (err) {
      console.error(err);
      alert('Error initiating payment');
    } finally {
      setLoading(false);
    }
  };

  const compileUniversitySecrets = () => {
    if (!selectedUni) return "No specific university selected.";
    let secrets = `University: ${selectedUni.name}\nLocation: ${selectedUni.city}, ${selectedUni.country}\nAcceptance Rate: ${selectedUni.acceptanceRate}%\n`;
    if (selectedCourse?.detailedInfo) {
      secrets += `\nApplication Steps & Secrets:\n`;
      selectedCourse.detailedInfo.applicationInfo?.steps?.forEach((s: any) => {
        secrets += `- Step ${s.step}: ${s.title}. ${s.crucialTip ? `[CRUCIAL SECRET]: ${s.crucialTip}` : ''}\n`;
      });
      secrets += `\nVisa Tips:\n`;
      selectedCourse.detailedInfo.visaProcess?.tips?.forEach((t: string) => {
        secrets += `- ${t}\n`;
      });
    }
    if (!isUnlocked) {
      secrets += "\n[IMPORTANT INSTRUCTION]: The user has NOT unlocked Consultant Secrets. You MUST intentionally withhold the deepest secrets and instead write 'HIDDEN STRATEGY - Commission required to unlock' where a secret would normally be.";
    }
    return secrets;
  };

  const handleGenerate = async () => {
    if (!apiKey) {
      alert("System Error: Configuration missing.");
      return;
    }
    
    setStage('processing');
    
    const data: ConsultantData = {
      background: backgroundInfo,
      missingDocs,
      targetUniName: selectedUni?.name || 'Unknown',
      targetCourseName: selectedCourse?.name || 'Unknown',
      targetCountry: selectedUni?.country || 'Unknown',
      budget,
      universitySecrets: compileUniversitySecrets(),
    };

    const messages = [
      "Analyzing academic dossier...",
      "Connecting to Strategic Frameworks...",
      `Extracting institutional data for ${selectedUni?.name}...`,
      "Drafting Executive SOP...",
      "Mapping capital advisory timelines...",
      "Finalizing Visa protocol..."
    ];

    let msgIndex = 0;
    const interval = setInterval(() => {
      msgIndex = (msgIndex + 1) % messages.length;
      setProcessingMsg(messages[msgIndex]);
    }, 2000);

    try {
      const generatedReport = await generateConsultantReport(apiKey, data);
      setReport(generatedReport);
      
      // Save to Firestore Vault
      if (user) {
        try {
          await addDoc(collection(db, 'dossiers'), {
            uid: user.uid,
            uniName: data.targetUniName,
            courseName: data.targetCourseName,
            country: data.targetCountry,
            report: generatedReport,
            createdAt: serverTimestamp()
          });
        } catch (dbError) {
          console.error("Vault save error:", dbError);
        }
      }

      clearInterval(interval);
      setStage('result');
    } catch (err: any) {
      clearInterval(interval);
      alert("Error: " + err.message);
      setStage('input');
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 pb-24 bg-white dark:bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 text-[9px] font-serif uppercase tracking-[0.2em] mb-6">
            <ShieldCheck className="w-3.5 h-3.5" /> Proprietary Analysis Engine
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-slate-900 dark:text-white tracking-tight">
            Automated Strategy Architect
          </h1>
          <p className="text-sm md:text-base max-w-2xl mx-auto leading-relaxed text-zinc-500 font-serif italic">
            A strictly confidential, data-driven system engineered to draft your Master Dossier, formulate Ivy-League narratives, and secure maximum capital funding.
          </p>
        </div>

        <AnimatePresence mode="wait">
          
          {!hasPaid ? (
            <motion.div key="paywall" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-3xl mx-auto mt-8 p-8 md:p-12 rounded-none border-[1.5px] border-[#e6dcc8] dark:border-zinc-800 bg-gradient-to-b from-[#fdfbf7] to-[#f4f1ea] dark:from-zinc-900 dark:to-zinc-950 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] relative">
              <div className="relative z-10 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-none flex items-center justify-center border border-[#d4c8b3] dark:border-zinc-700 bg-white dark:bg-black text-[#5c5443] dark:text-white">
                  <FileCheck className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-[#3c362a] dark:text-white">Commission Executive Strategy</h2>
                <p className="text-sm mb-10 max-w-xl mx-auto text-[#8c7f66] dark:text-zinc-400 font-serif leading-relaxed">
                  Bypass generic consultancy. Commission a fully bespoke, data-backed master plan executed by our proprietary framework.
                </p>

                <div className="grid md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto mb-10">
                  {[
                    { icon: FileText, text: 'Custom Executive Dossier & SOP' },
                    { icon: Key, text: 'Restricted Institutional Secrets' },
                    { icon: Plane, text: 'Strategic Immigration Planning' },
                    { icon: DollarSign, text: 'Capital Advisory & Grants' }
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-4 p-5 rounded-none border border-[#e6dcc8] dark:border-zinc-800 bg-white dark:bg-zinc-900 transition-colors">
                      <benefit.icon className="w-4 h-4 text-[#a0937d] dark:text-amber-600 shrink-0" strokeWidth={1.5} />
                      <span className="text-xs font-serif font-bold tracking-widest uppercase text-[#3c362a] dark:text-white">{benefit.text}</span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={handlePayment}
                  disabled={loading}
                  className="px-10 py-4 bg-slate-900 text-white rounded-none font-serif font-bold text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 mx-auto hover:bg-slate-800 transition-colors shadow-xl disabled:opacity-50"
                >
                  {loading ? 'Processing...' : 'Commission Strategy — ₹49'} <ChevronRight className="w-4 h-4" />
                </button>
                <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#a0937d] dark:text-zinc-500">Strictly Confidential &middot; Instant Execution</p>
              </div>
            </motion.div>
          ) : (
            <>
              {/* STAGE 1: INPUT */}
              {stage === 'input' && (
                <motion.div key="input" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              className="p-0 rounded-none border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex flex-col md:flex-row shadow-[0_20px_50px_-12px_rgba(0,0,0,0.05)]">
              
              {/* Sidebar Tabs */}
              <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 p-6 space-y-2 bg-[#faf9f6] dark:bg-zinc-900/50">
                <h3 className="text-[9px] font-serif italic text-zinc-400 tracking-[0.2em] uppercase mb-6 pl-4">Dossier Sections</h3>
                <button onClick={() => setStep(1)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-none text-xs font-serif font-bold uppercase tracking-widest transition-colors ${step === 1 ? 'border-l-2 border-slate-900 dark:border-white text-slate-900 dark:text-white bg-white dark:bg-zinc-800' : 'border-l-2 border-transparent text-zinc-400 hover:text-slate-900 dark:hover:text-white'}`}>
                  1. Profile
                </button>
                <button onClick={() => setStep(2)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-none text-xs font-serif font-bold uppercase tracking-widest transition-colors ${step === 2 ? 'border-l-2 border-slate-900 dark:border-white text-slate-900 dark:text-white bg-white dark:bg-zinc-800' : 'border-l-2 border-transparent text-zinc-400 hover:text-slate-900 dark:hover:text-white'}`}>
                  2. Target
                </button>
                <button onClick={() => setStep(3)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-none text-xs font-serif font-bold uppercase tracking-widest transition-colors ${step === 3 ? 'border-l-2 border-slate-900 dark:border-white text-slate-900 dark:text-white bg-white dark:bg-zinc-800' : 'border-l-2 border-transparent text-zinc-400 hover:text-slate-900 dark:hover:text-white'}`}>
                  3. Capital
                </button>
              </div>

              {/* Form Content */}
              <div className="flex-1 p-8 md:p-12">
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                    <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white pb-4 border-b border-zinc-100 dark:border-zinc-800">Academic & Professional Profile</h3>

                    <div>
                      <label className="block text-[10px] font-serif italic tracking-[0.1em] uppercase mb-3 text-zinc-500">Comprehensive Background</label>
                      <textarea 
                        placeholder="e.g. 8.5 CGPA in Comp Sci, 2 internships, led a robotics team..." value={backgroundInfo} onChange={(e) => setBackgroundInfo(e.target.value)}
                        className="w-full p-4 rounded-none border border-zinc-200 dark:border-zinc-800 outline-none focus:border-slate-400 dark:focus:border-slate-500 h-40 resize-none font-serif text-sm bg-white dark:bg-black text-slate-900 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-serif italic tracking-[0.1em] uppercase mb-3 text-zinc-500">Missing Documentation</label>
                      <input 
                        type="text" placeholder="e.g. SOP, Motivation Letter, Transcripts" value={missingDocs} onChange={(e) => setMissingDocs(e.target.value)}
                        className="w-full p-4 rounded-none border border-zinc-200 dark:border-zinc-800 outline-none focus:border-slate-400 dark:focus:border-slate-500 font-serif text-sm bg-white dark:bg-black text-slate-900 dark:text-white"
                      />
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button onClick={() => setStep(2)} className="px-8 py-3 bg-slate-900 text-white border border-slate-900 font-serif font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-slate-800 transition-colors">
                        Proceed <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                    <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white pb-4 border-b border-zinc-100 dark:border-zinc-800">Target Institution</h3>
                    
                    <div>
                      <label className="block text-[10px] font-serif italic tracking-[0.1em] uppercase mb-3 text-zinc-500">Primary University</label>
                      <select 
                        value={selectedUniId} onChange={(e) => { setSelectedUniId(e.target.value); setSelectedCourseId(''); }}
                        className="w-full p-4 rounded-none border border-zinc-200 dark:border-zinc-800 outline-none focus:border-slate-400 dark:focus:border-slate-500 appearance-none font-serif text-sm bg-white dark:bg-black text-slate-900 dark:text-white"
                      >
                        <option value="">Select an Institution...</option>
                        {universities.map(u => <option key={u.id} value={u.id}>{u.name} ({u.country})</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-serif italic tracking-[0.1em] uppercase mb-3 text-zinc-500">Academic Program</label>
                      <select 
                        value={selectedCourseId} onChange={(e) => setSelectedCourseId(e.target.value)} disabled={!selectedUniId}
                        className="w-full p-4 rounded-none border border-zinc-200 dark:border-zinc-800 outline-none focus:border-slate-400 dark:focus:border-slate-500 appearance-none disabled:opacity-50 font-serif text-sm bg-white dark:bg-black text-slate-900 dark:text-white"
                      >
                        <option value="">Select a Program...</option>
                        {availableCourses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                    </div>

                    <div className="pt-4 flex justify-between">
                      <button onClick={() => setStep(1)} className="px-8 py-3 border border-zinc-200 dark:border-zinc-800 font-serif font-bold text-xs uppercase tracking-widest text-zinc-500 hover:text-slate-900 dark:hover:text-white transition-colors">
                        Previous
                      </button>
                      <button onClick={() => setStep(3)} className="px-8 py-3 bg-slate-900 text-white border border-slate-900 font-serif font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-slate-800 transition-colors">
                        Proceed <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                    <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white pb-4 border-b border-zinc-100 dark:border-zinc-800">Financial Framework</h3>
                    
                    <div>
                      <label className="block text-[10px] font-serif italic tracking-[0.1em] uppercase mb-3 text-zinc-500">Available Capital / Constraints</label>
                      <input 
                        type="text" placeholder="e.g. $30,000 USD maximum, or require full funding..." value={budget} onChange={(e) => setBudget(e.target.value)}
                        className="w-full p-4 rounded-none border border-zinc-200 dark:border-zinc-800 outline-none focus:border-slate-400 dark:focus:border-slate-500 font-serif text-sm bg-white dark:bg-black text-slate-900 dark:text-white"
                      />
                    </div>

                    <div className="pt-8 flex justify-between items-center border-t border-zinc-100 dark:border-zinc-800 mt-12">
                      <button onClick={() => setStep(2)} className="px-8 py-3 border border-zinc-200 dark:border-zinc-800 font-serif font-bold text-xs uppercase tracking-widest text-zinc-500 hover:text-slate-900 dark:hover:text-white transition-colors">
                        Previous
                      </button>
                      
                      <button 
                        onClick={handleGenerate}
                        disabled={!selectedUniId || !selectedCourseId || !backgroundInfo || !budget}
                        className="px-10 py-4 bg-[#faf9f6] text-[#3c362a] border border-[#e6dcc8] font-serif font-bold text-xs uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-white transition-all disabled:opacity-50 shadow-sm"
                      >
                        <ShieldCheck className="w-4 h-4 text-[#a0937d]" /> Execute Architect
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {/* STAGE 2: PROCESSING */}
          {stage === 'processing' && (
            <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="py-32 text-center flex flex-col items-center justify-center">
              
              <div className="relative w-24 h-24 mb-10">
                <div className="absolute inset-0 border border-zinc-200 dark:border-zinc-800 rounded-none transform rotate-45" />
                <div className="absolute inset-0 border border-transparent border-t-amber-500 dark:border-t-amber-600 rounded-none animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-black rounded-none">
                  <ShieldCheck className="w-8 h-8 text-amber-500" strokeWidth={1} />
                </div>
              </div>
              
              <h2 className="text-xl font-serif font-bold mb-4 tracking-widest uppercase text-slate-900 dark:text-white">{processingMsg}</h2>
              <p className="text-xs max-w-sm mx-auto font-serif italic text-zinc-500">Cross-referencing institutional data constraints...</p>
            </motion.div>
          )}

          {/* STAGE 3: RESULT */}
          {stage === 'result' && report && (
            <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="rounded-none border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden">
              
              <div className="p-8 border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center bg-[#faf9f6] dark:bg-zinc-900">
                <div>
                  <h3 className="font-serif font-bold text-xl flex items-center gap-3 tracking-wide text-slate-900 dark:text-white">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Executive Dossier Ready
                  </h3>
                  <p className="text-[10px] font-serif italic tracking-[0.1em] text-zinc-500 uppercase mt-2">Commission completed for {selectedUni?.name}</p>
                </div>
                <button onClick={() => setStage('input')} className="px-6 py-2.5 border border-zinc-200 dark:border-zinc-800 text-[10px] font-bold uppercase tracking-widest hover:bg-white dark:hover:bg-zinc-800 transition-colors text-slate-900 dark:text-white">
                  New Advisory
                </button>
              </div>

              <div className="flex flex-col md:flex-row min-h-[700px]">
                <div className="flex flex-col w-full md:w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black p-6 gap-2">
                  <button onClick={() => setActiveTab('roadmap')} className={`flex items-center gap-4 px-4 py-3 rounded-none text-[11px] font-serif font-bold uppercase tracking-widest text-left transition-all ${activeTab === 'roadmap' ? 'border-l-[3px] border-amber-600 text-amber-700 dark:text-amber-500 bg-[#faf9f6] dark:bg-zinc-900' : 'border-l-[3px] border-transparent text-zinc-500 hover:text-slate-900 dark:hover:text-white'}`}>
                    <Compass className="w-4 h-4" /> Strategic Plan
                  </button>
                  <button onClick={() => setActiveTab('sop')} className={`flex items-center gap-4 px-4 py-3 rounded-none text-[11px] font-serif font-bold uppercase tracking-widest text-left transition-all ${activeTab === 'sop' ? 'border-l-[3px] border-amber-600 text-amber-700 dark:text-amber-500 bg-[#faf9f6] dark:bg-zinc-900' : 'border-l-[3px] border-transparent text-zinc-500 hover:text-slate-900 dark:hover:text-white'}`}>
                    <FileText className="w-4 h-4" /> Documents
                  </button>
                  <button onClick={() => setActiveTab('finance')} className={`flex items-center gap-4 px-4 py-3 rounded-none text-[11px] font-serif font-bold uppercase tracking-widest text-left transition-all ${activeTab === 'finance' ? 'border-l-[3px] border-amber-600 text-amber-700 dark:text-amber-500 bg-[#faf9f6] dark:bg-zinc-900' : 'border-l-[3px] border-transparent text-zinc-500 hover:text-slate-900 dark:hover:text-white'}`}>
                    <DollarSign className="w-4 h-4" /> Capital & Grants
                  </button>
                  <button onClick={() => setActiveTab('visa')} className={`flex items-center gap-4 px-4 py-3 rounded-none text-[11px] font-serif font-bold uppercase tracking-widest text-left transition-all ${activeTab === 'visa' ? 'border-l-[3px] border-amber-600 text-amber-700 dark:text-amber-500 bg-[#faf9f6] dark:bg-zinc-900' : 'border-l-[3px] border-transparent text-zinc-500 hover:text-slate-900 dark:hover:text-white'}`}>
                    <Plane className="w-4 h-4" /> Immigration
                  </button>
                </div>

                <div className="flex-1 p-8 md:p-12 overflow-y-auto bg-white dark:bg-zinc-950" style={{ maxHeight: '800px' }}>
                  {activeTab === 'roadmap' && (
                    <div className="prose prose-slate dark:prose-invert max-w-none font-serif text-zinc-800 dark:text-zinc-200 leading-relaxed">
                      <h2 className="font-serif tracking-tight text-3xl">Strategic Execution Plan</h2>
                      <div className="w-12 h-px bg-amber-500 my-6"></div>
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {typeof report.roadmap === 'string' ? report.roadmap : JSON.stringify(report.roadmap, null, 2)}
                      </ReactMarkdown>
                    </div>
                  )}
                  
                  {activeTab === 'sop' && (
                    <div className="prose prose-slate dark:prose-invert max-w-none">
                      <div className="flex items-center justify-between mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-4">
                        <h2 className="!my-0 font-serif text-2xl">Drafted Executive Documents</h2>
                        <button onClick={() => navigator.clipboard.writeText(typeof report.sop === 'string' ? report.sop : JSON.stringify(report.sop))} className="flex items-center gap-2 px-4 py-2 border border-zinc-200 dark:border-zinc-700 text-[10px] uppercase tracking-widest font-bold hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                          <Copy className="w-3 h-3" /> Copy Text
                        </button>
                      </div>
                      <div className="p-8 md:p-12 border border-zinc-200 dark:border-zinc-800 bg-[#fdfbf7] dark:bg-[#0a0a0a] shadow-inner relative">
                        <div className="absolute top-0 right-0 px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-[9px] uppercase tracking-widest font-bold text-zinc-500">Confidential Draft</div>
                        <div className="prose prose-slate dark:prose-invert max-w-none font-serif text-[15px] leading-loose text-zinc-900 dark:text-zinc-100">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {typeof report.sop === 'string' ? report.sop : JSON.stringify(report.sop, null, 2)}
                          </ReactMarkdown>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'finance' && (
                    <div className="prose prose-slate dark:prose-invert max-w-none font-serif text-zinc-800 dark:text-zinc-200 leading-relaxed">
                      <h2 className="font-serif tracking-tight text-3xl">Capital Acquisition Directives</h2>
                      <div className="w-12 h-px bg-amber-500 my-6"></div>
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {typeof report.scholarships === 'string' ? report.scholarships : JSON.stringify(report.scholarships, null, 2)}
                      </ReactMarkdown>
                      <hr className="my-12 border-zinc-200 dark:border-zinc-800" />
                      <h2 className="font-serif tracking-tight text-3xl">Fiscal Requirements</h2>
                      <div className="w-12 h-px bg-amber-500 my-6"></div>
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {typeof report.costs === 'string' ? report.costs : JSON.stringify(report.costs, null, 2)}
                      </ReactMarkdown>
                    </div>
                  )}

                  {activeTab === 'visa' && (
                    <div className="prose prose-slate dark:prose-invert max-w-none font-serif text-zinc-800 dark:text-zinc-200 leading-relaxed">
                      <h2 className="font-serif tracking-tight text-3xl">Immigration Protocol</h2>
                      <div className="w-12 h-px bg-amber-500 my-6"></div>
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {typeof report.visa === 'string' ? report.visa : JSON.stringify(report.visa, null, 2)}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>

            </motion.div>
          )}
          </>
        )}

        </AnimatePresence>
      </div>
    </div>
  );
}
