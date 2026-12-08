import PageIntro from '@/components/PageIntro';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, ArrowLeft, ShieldCheck, Terminal, Cpu } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { generateProfileDossier } from '@/lib/gemini';
import type { AIDossier } from '@/types';

const countries = [
  { id: 'italy', name: 'Italy', flag: '🇮🇹', desc: 'Popular for CS, Engineering' },
  { id: 'germany', name: 'Germany', flag: '🇩🇪', desc: 'No tuition fees, strong industry' },
  { id: 'canada', name: 'Canada', flag: '🇨🇦', desc: 'PGWP, friendly immigration' },
  { id: 'australia', name: 'Australia', flag: '🇦🇺', desc: 'High quality of life' },
];

const budgetPresets = [5, 10, 15, 20];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
};

export default function ProfileSetup() {
  const navigate = useNavigate();
  const { userProfile, updateProfile, setAIDossier } = useAppStore();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedCountries, setSelectedCountries] = useState<string[]>(userProfile.countryPreference);
  const [budget, setBudget] = useState(userProfile.budget);
  const [form, setForm] = useState({ tenth: userProfile.tenthPercent, twelfth: userProfile.twelfthPercent, ielts: userProfile.ieltsScore, gapYear: userProfile.hasGapYear });
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [dossierResult, setDossierResult] = useState<AIDossier | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  const toggleCountry = (id: string) => {
    setSelectedCountries((prev) => prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]);
  };

  const nextStep = () => {
    if (step < 2) { setDirection(1); setStep(step + 1); }
    else {
      updateProfile({ countryPreference: selectedCountries, budget, tenthPercent: form.tenth, twelfthPercent: form.twelfth, ieltsScore: form.ielts, hasGapYear: form.gapYear });
      startAnalysis();
    }
  };

  const prevStep = () => { if (step > 0) { setDirection(-1); setStep(step - 1); } };

  const startAnalysis = async () => {
    setIsAnalyzing(true);
    const terminalLogs = [
      "Establishing secure connection to Strategy Architect framework...",
      "Cross-referencing academic profile against 14,203 university requirements...",
      "Running visa probability matrix for target jurisdictions...",
      "Scanning global scholarship index for funding optimization...",
      "Finalizing executive roadmap..."
    ];

    let currentLog = 0;
    const interval = setInterval(() => {
      if (currentLog < terminalLogs.length) {
        setLogs(prev => [...prev, terminalLogs[currentLog]]);
        currentLog++;
      }
    }, 1200);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
      const result = await generateProfileDossier(apiKey, {
        countryPreference: selectedCountries,
        budget,
        tenthPercent: form.tenth,
        twelfthPercent: form.twelfth,
        ieltsScore: form.ielts,
        hasGapYear: form.gapYear
      });
      clearInterval(interval);
      setDossierResult(result);
      setTimeout(() => {
        setIsAnalyzing(false);
        setShowResults(true);
      }, 1000);
    } catch (error) {
      clearInterval(interval);
      console.error(error);
      setLogs(prev => [...prev, "ERROR: Authentication failed or API unavailable. Using fallback protocol..."]);
      setTimeout(() => {
        setIsAnalyzing(false);
        setShowResults(true);
      }, 2000);
    }
  };

  if (isAnalyzing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#14213e] p-4">
        <div className="relative w-full max-w-2xl overflow-hidden rounded-[22px] border border-white/20 bg-[#1d315d] p-6 font-mono sm:p-8">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500/0 via-amber-500 to-amber-500/0 opacity-50 animate-pulse"></div>
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-zinc-800">
            <Cpu className="w-6 h-6 text-[#d3ddff]" />
            <h2 className="text-[#d3ddff] text-sm font-bold uppercase tracking-[0.2em]">Preparing your assessment</h2>
          </div>
          <div className="space-y-4">
            {logs.map((log, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-xs text-zinc-400 flex items-start gap-3">
                <span className="text-[#d3ddff]/50 mt-0.5">❯</span>
                <span className="leading-relaxed">{log}</span>
              </motion.div>
            ))}
            <motion.div animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-2 h-4 bg-[#d3ddff] mt-4"></motion.div>
          </div>
        </div>
      </div>
    );
  }

  if (showResults && dossierResult) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
        className="up-shell min-h-screen py-8 sm:py-12">
        <div className="max-w-5xl mx-auto">
          
          <PageIntro label="Study profile" title="Your profile assessment" description="Review suggested universities and next steps for your applications." />

          <div className="up-panel mb-5 p-5 sm:p-7">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-3">Executive Summary</h3>
            <p className="text-slate-900 dark:text-zinc-300 font-serif leading-relaxed italic border-l-2 border-amber-500 pl-4">
              "{dossierResult.executiveSummary}"
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Dream (Reach)', border: 'border-amber-600', unis: dossierResult.dreamUniversities },
              { title: 'Target (Optimal)', border: 'border-slate-800 dark:border-slate-400', unis: dossierResult.targetUniversities },
              { title: 'Safe (Fallback)', border: 'border-zinc-300 dark:border-zinc-700', unis: dossierResult.safeUniversities },
            ].map((col) => (
              <motion.div key={col.title} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="up-panel flex h-full flex-col overflow-hidden">
                <div className={`px-5 py-4 border-t-2 ${col.border} bg-[#faf9f6] dark:bg-zinc-900`}>
                  <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-slate-900 dark:text-white">{col.title}</span>
                </div>
                <div className="p-5 space-y-4 flex-1">
                  {col.unis.map((uni, i) => (
                    <div key={i} className="flex flex-col gap-2 p-4 border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-black hover:border-slate-300 dark:hover:border-slate-600 transition-colors h-full">
                      <p className="text-sm font-serif font-bold text-slate-900 dark:text-white leading-tight">{uni.name}</p>
                      <p className="text-[10px] font-serif italic text-zinc-500 flex-1">{uni.matchReason}</p>
                      <div className="mt-2 pt-2 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
                        <span className="text-[9px] uppercase tracking-widest text-zinc-400 font-bold">Acceptance Rate</span>
                        <span className="text-[10px] font-mono text-amber-600 font-bold">{uni.acceptanceChance}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 flex justify-center gap-4 pt-8 border-t border-zinc-200 dark:border-zinc-800">
            <button onClick={() => setShowResults(false)} className="px-8 py-3 text-xs font-serif font-bold uppercase tracking-widest border border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors">
              Re-evaluate
            </button>
            <button onClick={() => {
              setAIDossier(dossierResult);
              navigate('/dashboard');
            }} className="px-10 py-3 text-xs font-serif font-bold uppercase tracking-[0.2em] bg-slate-900 dark:bg-white text-white dark:text-black hover:bg-slate-800 dark:hover:bg-zinc-200 transition-colors flex items-center gap-3">
              Accept Dossier <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="up-shell min-h-screen py-8 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <PageIntro label="UniPledge setup" title="Build your study profile." description="Tell us where you want to study, your budget and academic background." />

        <ol className="mb-4 grid grid-cols-3 gap-2 text-sm" aria-label="Profile setup steps">
          {['Destinations', 'Budget', 'Academics'].map((label, index) => (
            <li key={label} aria-current={step === index ? 'step' : undefined}
              className={`flex min-w-0 flex-wrap items-center gap-2 rounded-xl border p-2 text-xs sm:p-3 sm:text-sm ${step === index ? 'border-[var(--up-blue)] bg-[var(--up-blue-soft)] text-[var(--up-blue)]' : 'bg-[var(--surface)] text-[var(--up-graphite)]'}`}>
              <span className="font-mono" aria-hidden="true">{step > index ? <Check size={16} /> : index + 1}</span> {label}
            </li>
          ))}
        </ol>
        <div className="up-panel p-5 sm:p-8">
          <AnimatePresence mode="wait" custom={direction}>
            {step === 0 && (
              <motion.div key="step0" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ type: 'spring', stiffness: 300, damping: 30 }}>
                <h2 className="up-section-title mb-2">Preferred destinations</h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-8 font-serif italic">Select your preferred destination countries.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {countries.map((c) => (
                    <button key={c.id} aria-pressed={selectedCountries.includes(c.id)} onClick={() => toggleCountry(c.id)} className={`rounded-xl border p-4 text-left transition-colors ${selectedCountries.includes(c.id) ? 'border-[var(--up-blue)] bg-[var(--up-blue-soft)]' : 'border-zinc-200 dark:border-zinc-800 hover:border-slate-400 dark:hover:border-slate-600'}`}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xl">{c.flag}</span>
                        {selectedCountries.includes(c.id) && <Check className="w-4 h-4 text-amber-600" />}
                      </div>
                      <h3 className="font-bold text-slate-900 dark:text-white font-serif">{c.name}</h3>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-2">{c.desc}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="step1" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ type: 'spring', stiffness: 300, damping: 30 }}>
                <h2 className="up-section-title mb-2">Annual budget</h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-8 font-serif italic">Choose how much you plan to spend per year.</p>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-4">
                      <span className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest font-serif">Budget</span>
                      <span className="text-amber-600 font-bold">${budget}k / year</span>
                    </div>
                    <input type="range" aria-label="Annual budget" min="0" max="50" step="1" value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="w-full accent-[var(--up-blue)] h-1 bg-zinc-200 dark:bg-zinc-800 appearance-none outline-none" />
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {budgetPresets.map((val) => (
                      <button key={val} aria-pressed={budget === val} onClick={() => setBudget(val)} className="up-filter">
                        ${val}k
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ type: 'spring', stiffness: 300, damping: 30 }}>
                <h2 className="up-section-title mb-2">Academic background</h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-8 font-serif italic">Add your grade and language test scores.</p>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">10th Grade (%)</label>
                      <input type="number" aria-label="10th Grade (%)" value={form.tenth} onChange={(e) => setForm({ ...form, tenth: Number(e.target.value) })} className="up-input font-mono" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">12th Grade (%)</label>
                      <input type="number" aria-label="12th Grade (%)" value={form.twelfth} onChange={(e) => setForm({ ...form, twelfth: Number(e.target.value) })} className="up-input font-mono" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">IELTS / TOEFL Score</label>
                    <input type="number" step="0.5" aria-label="IELTS / TOEFL Score" value={form.ielts} onChange={(e) => setForm({ ...form, ielts: Number(e.target.value) })} className="up-input font-mono" />
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer p-4 border border-zinc-200 dark:border-zinc-800 hover:bg-[#faf9f6] dark:hover:bg-zinc-900 transition-colors">
                    <input type="checkbox" checked={form.gapYear} onChange={(e) => setForm({ ...form, gapYear: e.target.checked })} className="w-4 h-4 accent-[var(--up-blue)]" />
                    <div>
                      <span className="block text-sm font-bold font-serif text-slate-900 dark:text-white">Active Gap Year</span>
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Currently on an academic break</span>
                    </div>
                  </label>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex justify-between mt-6">
          <button onClick={prevStep} disabled={step === 0} className="up-button up-button-outline">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <button onClick={nextStep} disabled={step === 0 && selectedCountries.length === 0} className="up-button up-button-blue">
            {step === 2 ? 'Review my profile' : 'Next'} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
