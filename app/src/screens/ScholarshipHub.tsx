import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, CheckCircle2, ChevronDown, AlertTriangle, ArrowRight, Banknote, Calendar, Circle, XCircle, FileText, Clock, ShieldCheck, CreditCard, Building2, Filter, Lock } from 'lucide-react';
import { scholarships } from '@/data/scholarships';
import { Link } from 'react-router-dom';
import { useUnlock } from '@/context/UnlockContext';

export default function ScholarshipHub() {
  const { isUnlocked, setShowUnlockModal } = useUnlock();
  const [activeTab, setActiveTab] = useState<'eligible' | 'maybe' | 'not-eligible'>('eligible');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [completedDocs, setCompletedDocs] = useState<Record<string, boolean>>({});

  // Filters state
  const [selectedCountry, setSelectedCountry] = useState<string>('All');
  const [selectedUniversity, setSelectedUniversity] = useState<string>('All');
  const [selectedCourse, setSelectedCourse] = useState<string>('All');

  // Cascading Dropdown Logic
  const countries = useMemo(() => ['All', ...Array.from(new Set(scholarships.map(s => s.country)))], []);

  const universities = useMemo(() => {
    const relevantScholarships = selectedCountry === 'All'
      ? scholarships
      : scholarships.filter(s => s.country === selectedCountry);
    return ['All', ...Array.from(new Set(relevantScholarships.flatMap(s => s.eligibleUniversities)))].sort();
  }, [selectedCountry]);

  const courses = useMemo(() => {
    const relevantScholarships = scholarships.filter(s => {
      const matchCountry = selectedCountry === 'All' || s.country === selectedCountry;
      const matchUni = selectedUniversity === 'All' || s.eligibleUniversities.includes(selectedUniversity);
      return matchCountry && matchUni;
    });
    return ['All', ...Array.from(new Set(relevantScholarships.flatMap(s => s.eligibleCourses)))].sort();
  }, [selectedCountry, selectedUniversity]);

  // Handlers to reset child dropdowns when a parent changes
  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCountry(e.target.value);
    setSelectedUniversity('All');
    setSelectedCourse('All');
  };

  const handleUniversityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedUniversity(e.target.value);
    setSelectedCourse('All');
  };

  // Filter scholarships based on tab AND filter selections
  const filtered = scholarships.filter((s) => {
    const matchesTab = s.eligibility === activeTab;
    const matchesCountry = selectedCountry === 'All' || s.country === selectedCountry;
    const matchesUni = selectedUniversity === 'All' || s.eligibleUniversities.includes(selectedUniversity);
    const matchesCourse = selectedCourse === 'All' || s.eligibleCourses.includes(selectedCourse);
    return matchesTab && matchesCountry && matchesUni && matchesCourse;
  });

  const totalEligible = scholarships.filter(s => s.eligibility === 'eligible').length;
  const totalAmount = scholarships
    .filter(s => s.eligibility === 'eligible')
    .reduce((sum, s) => sum + s.amountValue, 0);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val * 90);
  };

  const toggleDoc = (docId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedDocs(prev => ({ ...prev, [docId]: !prev[docId] }));
  };

  return (
    <div className="pt-20 px-4 pb-12 min-h-screen" style={{ backgroundColor: 'var(--background)' }}>
      <div className="max-w-5xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-semibold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Trophy className="w-6 h-6 text-amber-500" /> Exhaustive Scholarship Intelligence
            </h1>
            <p className="text-sm mt-2 max-w-2xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              We've unlocked the deepest layers of scholarship data. View precise disbursement timelines, maintenance rules, banking requirements, and exact ISEE Parificato strategies.
            </p>
          </div>
        </div>

        {/* Dynamic Stats Board */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="p-5 rounded-2xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-tertiary)' }}>Total Funding Potential</p>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl font-bold" style={{ color: 'var(--success)' }}>{formatCurrency(totalAmount)}</span>
            </div>
            <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>Across {totalEligible} high-probability matches</p>
          </div>
          <div className="p-5 rounded-2xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-tertiary)' }}>Highest Match</p>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>DSU Toscana (87%)</span>
            </div>
            <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>Matches your ISEE & GPA profile</p>
          </div>
          <div className="p-5 rounded-2xl border flex flex-col justify-center" style={{ backgroundColor: 'rgba(107,70,193,0.05)', borderColor: 'rgba(107,70,193,0.2)' }}>
            <p className="text-sm font-semibold mb-2" style={{ color: 'var(--primary-color)' }}>ISEE Calculation Help?</p>
            <Link to="/mentors" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-white bg-[var(--primary-color)] transition-transform hover:scale-[1.02]">
              Book an ISEE Expert <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Filters Section */}
        <div className="p-5 rounded-2xl border mb-6" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <Filter className="w-4 h-4 text-[var(--primary-color)]" /> Target Your Search
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Country Filter */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-tertiary)' }}>Country</label>
              <div className="relative">
                <select
                  value={selectedCountry}
                  onChange={handleCountryChange}
                  className="w-full appearance-none p-3 pr-10 rounded-xl border text-sm font-medium outline-none transition-colors focus:ring-2 focus:ring-[var(--primary-color)]"
                  style={{ backgroundColor: 'var(--surface-secondary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                >
                  {countries.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-tertiary)' }} />
              </div>
            </div>

            {/* University Filter */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-tertiary)' }}>University {selectedCountry !== 'All' && `in ${selectedCountry}`}</label>
              <div className="relative">
                <select
                  value={selectedUniversity}
                  onChange={handleUniversityChange}
                  className="w-full appearance-none p-3 pr-10 rounded-xl border text-sm font-medium outline-none transition-colors focus:ring-2 focus:ring-[var(--primary-color)]"
                  style={{ backgroundColor: 'var(--surface-secondary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                  disabled={universities.length <= 1}
                >
                  {universities.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
                <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-tertiary)' }} />
              </div>
            </div>

            {/* Course Filter */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-tertiary)' }}>Course Category {selectedUniversity !== 'All' && `at ${selectedUniversity}`}</label>
              <div className="relative">
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full appearance-none p-3 pr-10 rounded-xl border text-sm font-medium outline-none transition-colors focus:ring-2 focus:ring-[var(--primary-color)]"
                  style={{ backgroundColor: 'var(--surface-secondary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                  disabled={courses.length <= 1}
                >
                  {courses.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-tertiary)' }} />
              </div>
            </div>

          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 p-1 rounded-xl mb-6 inline-flex overflow-x-auto max-w-full scrollbar-hide" style={{ backgroundColor: 'var(--surface-secondary)' }}>
          {[
            { id: 'eligible', label: 'High Probability', count: scholarships.filter(s => s.eligibility === 'eligible').length, icon: CheckCircle2, color: 'var(--success)' },
            { id: 'maybe', label: 'Stretch Matches', count: scholarships.filter(s => s.eligibility === 'maybe').length, icon: AlertTriangle, color: 'var(--warning)' },
            { id: 'not-eligible', label: 'Not Eligible', count: scholarships.filter(s => s.eligibility === 'not-eligible').length, icon: XCircle, color: 'var(--error)' }
          ].map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id as any)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap"
              style={{
                backgroundColor: activeTab === tab.id ? 'var(--surface)' : 'transparent',
                color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-tertiary)',
                boxShadow: activeTab === tab.id ? '0 2px 4px rgba(0,0,0,0.05)' : 'none'
              }}>
              <tab.icon className="w-4 h-4" style={{ color: activeTab === tab.id ? tab.color : 'inherit' }} />
              {tab.label} <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-zinc-200 dark:bg-zinc-700">{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Scholarship Cards */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-12 text-center border border-dashed rounded-2xl" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
                <p className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>No scholarships match your exact filter criteria.</p>
                <button onClick={() => { setSelectedCountry('All'); setSelectedUniversity('All'); setSelectedCourse('All'); }} className="mt-4 text-xs font-bold px-4 py-2 rounded-lg text-white bg-[var(--primary-color)]">
                  Clear Filters
                </button>
              </motion.div>
            ) : (
              filtered.map((s) => {
                const isExpanded = expandedId === s.id;

                return (
                  <motion.div key={s.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                    className="rounded-2xl border overflow-hidden transition-colors"
                    style={{ backgroundColor: 'var(--surface)', borderColor: isExpanded ? 'var(--primary-color)' : 'var(--border)' }}>

                    <div className="p-5 cursor-pointer" onClick={() => setExpandedId(isExpanded ? null : s.id)}>
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg flex-shrink-0" style={{ backgroundColor: 'rgba(107,70,193,0.1)', color: 'var(--primary-color)' }}>
                            {s.country === 'Italy' ? 'IT' : s.country === 'Germany' ? 'DE' : s.country === 'Canada' ? 'CA' : s.country.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <h3 className="font-display text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{s.name}</h3>
                            <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>{s.description}</p>
                            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs font-semibold">
                              <span className="flex items-center gap-1" style={{ color: 'var(--text-tertiary)' }}><Calendar className="w-3.5 h-3.5" /> Deadline: {s.deadline}</span>
                              <span className="flex items-center gap-1" style={{ color: 'var(--success)' }}><CheckCircle2 className="w-3.5 h-3.5" /> {s.matchPercent}% Match</span>
                              <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                                <Building2 className="w-3.5 h-3.5" /> {s.eligibleUniversities.length} Eligible Unis
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between md:flex-col md:items-end gap-2 md:min-w-[120px]">
                          <p className="font-display text-xl font-bold" style={{ color: 'var(--primary-color)' }}>{s.amount}</p>
                          <button className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide px-3 py-1.5 rounded-lg border transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                            {isExpanded ? 'Hide Deep Intel' : 'View Deep Intel'} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                          </button>
                        </div>
                      </div>
                    </div>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t" style={{ borderColor: 'var(--border)' }}>
                          <div className="p-6 grid lg:grid-cols-2 gap-8" style={{ backgroundColor: 'var(--surface-secondary)' }}>

                            <div className="space-y-6">
                              <div className="bg-amber-50 dark:bg-amber-950/30 p-5 rounded-xl border border-amber-200 dark:border-amber-900/50 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-2 opacity-10">
                                  <AlertTriangle className="w-16 h-16" />
                                </div>
                                <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2 text-amber-800 dark:text-amber-500">
                                  <AlertTriangle className="w-4 h-4" /> The Absolute Truth
                                </h4>
                                <div className="relative">
                                  <p
                                    className={`text-sm font-medium text-amber-900 dark:text-amber-200/90 relative z-10 leading-relaxed ${!isUnlocked ? 'blur-md select-none cursor-pointer transition-all duration-300' : ''}`}
                                    onClick={() => !isUnlocked && setShowUnlockModal(true)}
                                  >
                                    {s.consultantSecret}
                                  </p>
                                  {!isUnlocked && (
                                    <div
                                      className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer"
                                      onClick={() => setShowUnlockModal(true)}
                                    >
                                      <div className="bg-black/90 text-white text-xs font-bold px-4 py-2 rounded-full flex items-center gap-2 shadow-lg transform transition-transform hover:scale-105">
                                        <Lock className="w-3.5 h-3.5" /> Unlock Secret
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>

                              <div className="p-4 rounded-xl border border-red-100 bg-red-50 dark:border-red-900/30 dark:bg-red-950/20">
                                <h4 className="text-sm font-bold flex items-center gap-2 mb-3 text-red-800 dark:text-red-400">
                                  <ShieldCheck className="w-4 h-4" /> How to NOT Lose the Scholarship
                                </h4>
                                <ul className="space-y-2">
                                  {s.maintenanceRules.map((rule, idx) => (
                                    <li key={idx} className="flex gap-2 text-xs text-red-900/80 dark:text-red-300/80 leading-relaxed">
                                      <span className="font-bold mt-0.5">•</span>
                                      <span>{rule}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="p-4 rounded-xl border bg-blue-50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-900/30">
                                <h4 className="text-sm font-bold flex items-center gap-2 mb-2 text-blue-800 dark:text-blue-400">
                                  <CreditCard className="w-4 h-4" /> Disbursement & Banking
                                </h4>
                                <p className="text-xs text-blue-900/80 dark:text-blue-300/80 leading-relaxed font-medium">
                                  {s.disbursementMethod}
                                </p>
                              </div>

                              <div>
                                <h4 className="text-sm font-bold flex items-center gap-2 mb-3" style={{ color: 'var(--text-primary)' }}>
                                  <Banknote className="w-4 h-4 text-emerald-500" /> Granular Financial Breakdown
                                </h4>
                                <div className="space-y-2">
                                  {s.financialBreakdown.map((fin, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 rounded-lg border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
                                      <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>{fin.label}</span>
                                      <div className="flex items-center gap-3">
                                        <span className="font-display font-bold" style={{ color: 'var(--text-primary)' }}>{fin.amount}</span>
                                        <span className="text-[10px] uppercase font-bold px-2 py-1 rounded-md w-24 text-center" style={{
                                          backgroundColor: fin.type === 'upfront' ? 'rgba(59,130,246,0.1)' : fin.type === 'waiver' ? 'rgba(16,185,129,0.1)' : 'rgba(139,92,246,0.1)',
                                          color: fin.type === 'upfront' ? 'var(--info)' : fin.type === 'waiver' ? 'var(--success)' : '#8b5cf6'
                                        }}>
                                          {fin.type === 'upfront' ? 'Direct Cash' : fin.type === 'waiver' ? 'Fee Waiver' : 'Monthly'}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div className="space-y-6">
                              <div>
                                <h4 className="text-sm font-bold flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
                                  <Clock className="w-4 h-4 text-purple-500" /> Realistic Timeline
                                </h4>
                                <div className="relative border-l-2 ml-2 space-y-4 pb-2" style={{ borderColor: 'var(--border)' }}>
                                  {s.timeline.map((event, idx) => (
                                    <div key={idx} className="relative pl-5">
                                      <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--primary-color)' }}></div>
                                      <p className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: 'var(--primary-color)' }}>{event.date}</p>
                                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{event.event}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="text-sm font-bold flex items-center gap-2 mb-3" style={{ color: 'var(--text-primary)' }}>
                                  <ArrowRight className="w-4 h-4 text-orange-500" /> Exact Action Plan
                                </h4>
                                <div className="space-y-3">
                                  {s.applicationSteps.map((step, i) => (
                                    <div key={i} className="flex gap-3">
                                      <div className="w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 bg-zinc-200 dark:bg-zinc-800" style={{ color: 'var(--text-primary)' }}>
                                        {step.step}
                                      </div>
                                      <div>
                                        <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{step.title}</p>
                                        <p className="text-xs mt-0.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{step.description}</p>
                                        {step.link && <a href={step.link} target="_blank" rel="noreferrer" className="text-[10px] font-bold text-orange-600 hover:underline mt-1 inline-block">Go to Official Portal \u2192</a>}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="text-sm font-bold flex items-center justify-between mb-3" style={{ color: 'var(--text-primary)' }}>
                                  <span className="flex items-center gap-2"><FileText className="w-4 h-4 text-emerald-600" /> Flawless Document Checklist</span>
                                </h4>
                                <p className="text-xs mb-3 text-zinc-500">Track documents exactly as the consulate/university demands them.</p>
                                <div className="space-y-2">
                                  {s.documentChecklist.map((doc, idx) => {
                                    const docKey = `${s.id}-${idx}`;
                                    const isDone = !!completedDocs[docKey];

                                    return (
                                      <div key={idx} className="p-3.5 rounded-xl border transition-colors cursor-pointer"
                                        onClick={(e) => toggleDoc(docKey, e)}
                                        style={{
                                          backgroundColor: isDone ? 'rgba(16,185,129,0.05)' : 'var(--surface)',
                                          borderColor: isDone ? 'rgba(16,185,129,0.3)' : 'var(--border)'
                                        }}>
                                        <div className="flex items-start gap-3">
                                          <button className="mt-0.5 flex-shrink-0 transition-transform active:scale-90">
                                            {isDone ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Circle className="w-5 h-5 text-zinc-400" />}
                                          </button>
                                          <div>
                                            <p className={`font-semibold text-sm ${isDone ? 'line-through text-zinc-500' : ''}`} style={{ color: isDone ? 'var(--text-tertiary)' : 'var(--text-primary)' }}>
                                              {doc.name}
                                              {doc.isMandatory && !isDone && <span className="ml-2 text-[9px] uppercase font-bold text-red-500 bg-red-50 px-1.5 py-0.5 rounded">Required</span>}
                                            </p>
                                            <div className="mt-2 p-2 rounded bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
                                              <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                                <span className="font-bold text-zinc-900 dark:text-zinc-300">Strict Format: </span>
                                                {doc.consultantTip}
                                              </p>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
