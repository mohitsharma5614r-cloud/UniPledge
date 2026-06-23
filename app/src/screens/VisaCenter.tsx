import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, FileText, AlertTriangle, ChevronDown, CheckCircle2, Circle, GraduationCap, Banknote, HelpCircle, ArrowRight, Mic } from 'lucide-react';
import { Link } from 'react-router-dom';
import { visaGuides } from '@/data/visaGuides';

export default function VisaCenter() {
  const [selectedCountryId, setSelectedCountryId] = useState<string>(visaGuides[0].id);
  const [completedDocs, setCompletedDocs] = useState<Record<string, boolean>>({});
  const [expandedDocId, setExpandedDocId] = useState<string | null>(null);

  const currentGuide = visaGuides.find(g => g.id === selectedCountryId) || visaGuides[0];

  const toggleDoc = (docId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedDocs(prev => ({ ...prev, [docId]: !prev[docId] }));
  };

  const completedCount = currentGuide.documents.filter(d => completedDocs[d.id]).length;
  const progressPercent = Math.round((completedCount / currentGuide.documents.length) * 100);

  return (
    <div className="pt-20 px-4 pb-12 min-h-screen" style={{ backgroundColor: 'var(--background)' }}>
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-semibold" style={{ color: 'var(--text-primary)' }}>Consultant-Grade Visa Center</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Stop paying agents. Everything you need is right here.</p>
          </div>
          
          {/* Country Selector */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {visaGuides.map(guide => (
              <button 
                key={guide.id}
                onClick={() => setSelectedCountryId(guide.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap border-2 ${selectedCountryId === guide.id ? 'border-[var(--primary-color)]' : 'border-transparent'}`}
                style={{ 
                  backgroundColor: selectedCountryId === guide.id ? 'rgba(107,70,193,0.1)' : 'var(--surface)',
                  color: selectedCountryId === guide.id ? 'var(--primary-color)' : 'var(--text-secondary)'
                }}>
                {guide.countryName}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Stats Board */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="p-5 rounded-2xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-tertiary)' }}>Approval Probability</p>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl font-bold" style={{ color: 'var(--success)' }}>{currentGuide.approvalProbability}%</span>
              <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>Based on data</span>
            </div>
          </div>
          <div className="p-5 rounded-2xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-tertiary)' }}>Expected Timeline</p>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{currentGuide.expectedTimeline}</span>
            </div>
          </div>
          <div className="p-5 rounded-2xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-tertiary)' }}>Mandatory Visa Fees</p>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{currentGuide.totalCost}</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column: Flow & Documents */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Step-by-Step Flow */}
            <section>
              <h2 className="font-display text-xl font-semibold flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
                <GraduationCap className="w-5 h-5 text-[var(--primary-color)]" /> Step-by-Step Flow
              </h2>
              <div className="space-y-4">
                {currentGuide.steps.map((step, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-xl border relative overflow-hidden" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0" style={{ backgroundColor: 'rgba(107,70,193,0.1)', color: 'var(--primary-color)' }}>
                      {step.step}
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{step.title}</h3>
                      <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{step.description}</p>
                      {step.link && (
                        <a href={step.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 mt-2 text-xs font-semibold hover:underline" style={{ color: 'var(--primary-color)' }}>
                          Go to Official Portal <ArrowRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Document Checklist */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-semibold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  <FileText className="w-5 h-5 text-emerald-500" /> Interactive Checklist
                </h2>
                <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>{progressPercent}% Ready</span>
              </div>
              
              <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 mb-6 overflow-hidden">
                <motion.div className="h-full rounded-full" style={{ backgroundColor: 'var(--success)' }} initial={{ width: 0 }} animate={{ width: `${progressPercent}%` }} transition={{ duration: 0.5 }} />
              </div>

              <div className="space-y-3">
                {currentGuide.documents.map((doc) => {
                  const isDone = !!completedDocs[doc.id];
                  const isExpanded = expandedDocId === doc.id;
                  
                  return (
                    <div key={doc.id} className="rounded-xl border transition-all" style={{ backgroundColor: isDone ? 'rgba(16,185,129,0.05)' : 'var(--surface)', borderColor: isDone ? 'rgba(16,185,129,0.3)' : 'var(--border)' }}>
                      <div className="p-4 flex items-center justify-between cursor-pointer" onClick={() => setExpandedDocId(isExpanded ? null : doc.id)}>
                        <div className="flex items-center gap-3">
                          <button onClick={(e) => toggleDoc(doc.id, e)} className="flex-shrink-0 transition-transform active:scale-90">
                            {isDone ? <CheckCircle2 className="w-6 h-6 text-emerald-500" /> : <Circle className="w-6 h-6 text-zinc-400" />}
                          </button>
                          <div>
                            <p className={`font-semibold text-sm ${isDone ? 'line-through text-zinc-500' : ''}`} style={{ color: isDone ? 'var(--text-tertiary)' : 'var(--text-primary)' }}>{doc.name}</p>
                            {doc.isMandatory && !isDone && <span className="text-[10px] uppercase font-bold text-red-500">Mandatory</span>}
                          </div>
                        </div>
                        <ChevronDown className={`w-5 h-5 transition-transform text-zinc-400 ${isExpanded ? 'rotate-180' : ''}`} />
                      </div>
                      
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                            <div className="p-4 pt-0 border-t" style={{ borderColor: 'var(--border)' }}>
                              <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded-lg border border-amber-100 dark:border-amber-900/50 mt-3">
                                <p className="text-xs font-bold text-amber-800 dark:text-amber-500 mb-1 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> Consultant Secret</p>
                                <p className="text-sm text-amber-900 dark:text-amber-200/80">{doc.consultantTip}</p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Column: Financials & Interview */}
          <div className="space-y-8">
            {/* Financial Calculator / Breakdown */}
            <section className="p-6 rounded-2xl" style={{ backgroundColor: 'var(--surface-secondary)' }}>
              <h2 className="font-display text-lg font-semibold flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
                <Banknote className="w-5 h-5 text-blue-500" /> Financial Breakdown
              </h2>
              <div className="space-y-4">
                {currentGuide.financialBreakdown.map((fin, i) => (
                  <div key={i} className="pb-4 border-b last:border-0 last:pb-0" style={{ borderColor: 'var(--border)' }}>
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{fin.label}</span>
                      <span className="font-display font-bold" style={{ color: fin.isUpfront ? 'var(--primary-color)' : 'var(--text-primary)' }}>{fin.amount}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-medium uppercase px-2 py-0.5 rounded-full" style={{ backgroundColor: fin.isUpfront ? 'rgba(239,68,68,0.1)' : 'rgba(59,130,246,0.1)', color: fin.isUpfront ? 'var(--error)' : 'var(--info)' }}>
                        {fin.isUpfront ? 'Paid Upfront' : 'Show in Bank'}
                      </span>
                    </div>
                    {fin.note && <p className="text-xs mt-2" style={{ color: 'var(--text-secondary)' }}>{fin.note}</p>}
                  </div>
                ))}
              </div>
            </section>

            {/* Common Rejections */}
            <section className="p-6 rounded-2xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30">
              <h2 className="font-display text-lg font-semibold flex items-center gap-2 mb-4 text-red-800 dark:text-red-400">
                <AlertTriangle className="w-5 h-5" /> Top Rejection Reasons
              </h2>
              <ul className="space-y-3">
                {currentGuide.commonMistakes.map((mistake, i) => (
                  <li key={i} className="flex gap-2 text-sm text-red-900/80 dark:text-red-300/80">
                    <span className="font-bold flex-shrink-0">•</span>
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Mock Interview */}
            <section>
              <h2 className="font-display text-lg font-semibold flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
                <HelpCircle className="w-5 h-5 text-purple-500" /> Interview Prep
              </h2>
              <div className="space-y-4">
                {currentGuide.interviewQuestions.map((qa, i) => (
                  <div key={i} className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
                    <p className="font-semibold text-sm italic mb-3" style={{ color: 'var(--text-primary)' }}>"{qa.question}"</p>
                    <div className="pl-3 border-l-2" style={{ borderColor: 'var(--primary-color)' }}>
                      <p className="text-xs uppercase font-bold mb-1" style={{ color: 'var(--primary-color)' }}>How to answer:</p>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{qa.consultantAdvice}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-6 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 backdrop-blur-sm">
                  <Mic className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display font-bold text-xl mb-2">Practice with AI Visa Officer</h3>
                <p className="text-white/80 text-sm mb-4">Don't risk a rejection. Do a real-time mock interview with our AI simulator.</p>
                <Link to="/visa-simulator" className="inline-block w-full py-3 rounded-xl bg-white text-indigo-600 font-bold hover:scale-105 transition-transform shadow-xl">
                  Start Mock Interview
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
