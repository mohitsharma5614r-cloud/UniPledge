import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown, AlertTriangle, ArrowRight, Banknote, Calendar, Circle, FileText, Clock, ShieldCheck, CreditCard, Building2, Lock } from 'lucide-react';
import { scholarships } from '@/data/scholarships';
import { Link } from 'react-router-dom';
import { useUnlock } from '@/context/UnlockContext';
import type { Scholarship } from '@/types';

const eligibilityOptions: { id: Scholarship['eligibility']; label: string }[] = [
  { id: 'eligible', label: 'High probability' },
  { id: 'maybe', label: 'Stretch matches' },
  { id: 'not-eligible', label: 'Not eligible' },
];

export default function ScholarshipHub() {
  const { isUnlocked, setShowUnlockModal } = useUnlock();
  const [activeTab, setActiveTab] = useState<Scholarship['eligibility']>('eligible');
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

  const toggleDoc = (docId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedDocs(prev => ({ ...prev, [docId]: !prev[docId] }));
  };

  return (
    <div className="up-shell up-interior">
      <div className="mx-auto max-w-6xl">
        <header className="up-page-heading">
          <p className="up-label">Scholarship directory</p>
          <h1 className="up-display">Fund your next chapter.</h1>
          <p>Find awards by country, university and course. Compare eligibility, deadlines and application steps.</p>
        </header>

        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="up-panel p-5">
            <p className="up-label text-[var(--up-graphite)]">Funding listings</p>
            <p className="mt-2 font-display text-5xl leading-none">{scholarships.length}</p>
          </div>
          <div className="up-panel p-5">
            <p className="up-label text-[var(--up-graphite)]">Countries covered</p>
            <p className="mt-2 font-display text-5xl leading-none">{countries.length - 1}</p>
          </div>
          <div className="up-panel col-span-2 flex flex-wrap items-center justify-between gap-x-3 !border-[#bcccf2] !bg-[#e8edfa] px-5 py-2 sm:col-span-1 sm:block sm:py-5">
            <p className="up-label text-[var(--up-blue)]">Applying in Italy?</p>
            <Link to="/mentors" className="up-text-link">Get help with ISEE <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>

        <div className="up-panel mb-6 p-4 sm:p-5">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="min-w-0">
              <label htmlFor="scholarship-country" className="up-label mb-2">Country</label>
              <select id="scholarship-country" className="up-input" value={selectedCountry} onChange={handleCountryChange}>
                {countries.map((country) => <option key={country} value={country}>{country === 'All' ? 'All countries' : country}</option>)}
              </select>
            </div>
            <div className="min-w-0">
              <label htmlFor="scholarship-university" className="up-label mb-2">University</label>
              <select id="scholarship-university" className="up-input" value={selectedUniversity} onChange={handleUniversityChange} disabled={universities.length <= 1}>
                {universities.map((university) => <option key={university} value={university}>{university === 'All' ? 'All universities' : university}</option>)}
              </select>
            </div>
            <div className="min-w-0">
              <label htmlFor="scholarship-course" className="up-label mb-2">Course category</label>
              <select id="scholarship-course" className="up-input" value={selectedCourse} onChange={(event) => setSelectedCourse(event.target.value)} disabled={courses.length <= 1}>
                {courses.map((course) => <option key={course} value={course}>{course === 'All' ? 'All courses' : course}</option>)}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Eligibility filters">
            {eligibilityOptions.map(({ id, label }) => (
              <button type="button" className="up-filter" key={id} onClick={() => setActiveTab(id)} aria-pressed={activeTab === id}>{label}</button>
            ))}
          </div>
        </div>

        <p className="up-label mb-4 text-[var(--up-graphite)]" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'scholarship' : 'scholarships'}{selectedCountry !== 'All' && ` in ${selectedCountry}`}
        </p>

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
                    className="up-panel overflow-hidden transition-colors"
                    style={{ backgroundColor: 'var(--surface)', borderColor: isExpanded ? 'var(--primary-color)' : 'var(--border)' }}>

                    <div className="p-5">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg flex-shrink-0" style={{ backgroundColor: '#e8edfa', color: 'var(--primary-color)' }}>
                            {s.country === 'Italy' ? 'IT' : s.country === 'Germany' ? 'DE' : s.country === 'Canada' ? 'CA' : s.country.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <h3 className="font-display text-[27px] leading-none" style={{ color: 'var(--text-primary)' }}>{s.name}</h3>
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
                          <button type="button" aria-expanded={isExpanded} aria-label={`${isExpanded ? "Hide details for" : "View details for"} ${s.name}`} onClick={() => setExpandedId(isExpanded ? null : s.id)} className="up-button up-button-outline !min-h-9 !px-3 !py-1.5">
                            {isExpanded ? 'Hide details' : 'View details'} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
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
                                  <AlertTriangle className="w-4 h-4" /> Application advice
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
                                  <ShieldCheck className="w-4 h-4" /> Keeping your scholarship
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
                                  <Clock className="w-4 h-4 text-purple-500" /> Timeline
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
                                  <ArrowRight className="w-4 h-4 text-orange-500" /> How to apply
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
                                  <span className="flex items-center gap-2"><FileText className="w-4 h-4 text-emerald-600" /> Document checklist</span>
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
