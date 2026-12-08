import React, { useState, useEffect } from 'react';
import { Drawer } from 'vaul';
import type { University, Course } from '@/types';
import { 
  X, MapPin, GraduationCap, Banknote, ShieldCheck, 
  CheckCircle2, FileText, Globe, Lightbulb, ChevronRight, Sparkles, UserCheck, ArrowLeft, Bot
} from 'lucide-react';
import * as Accordion from '@radix-ui/react-accordion';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import CampusImage from './CampusImage';

interface Props {
  university: University;
  onClose: () => void;
}

export function UniversityDetailSheet({ university, onClose }: Props) {
  const { photoCredit } = university;
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showMentorPopup, setShowMentorPopup] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (step !== 3) return;
    const timer = window.setTimeout(() => setShowMentorPopup(true), 2000);
    return () => window.clearTimeout(timer);
  }, [step, selectedCourse]);

  // Derive unique categories from the programs array
  const categories = Array.from(new Set(university.programs?.map(p => p.category) || []));
  
  // Programs for the selected category
  const availablePrograms = university.programs?.filter(p => p.category === selectedCategory) || [];

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setStep(2);
  };

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
    setShowMentorPopup(false);
    setStep(3);
  };

  return (
    <Drawer.Root open onOpenChange={(open) => !open && onClose()}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm" />
        <Drawer.Content aria-describedby={undefined} className="bg-white dark:bg-zinc-950 flex flex-col rounded-t-[32px] mt-24 max-h-[90vh] fixed bottom-0 left-0 right-0 z-50 border border-zinc-200 dark:border-zinc-800 shadow-2xl focus:outline-none overflow-hidden">
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-zinc-300 dark:bg-zinc-700 rounded-full z-10" />
          
          <div className="flex-1 overflow-y-auto w-full mx-auto pb-24 relative hide-scrollbar">
            {/* Header Image */}
            <div className="relative h-64 w-full md:h-72">
              <CampusImage key={university.id} src={university.image} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <button 
                aria-label="Close university details"
                onClick={onClose}
                className="absolute right-4 top-5 z-20 grid h-11 w-11 place-items-center rounded-full bg-[#14213e]/80 text-white backdrop-blur-md transition-colors hover:bg-[#14213e] focus-visible:outline-white sm:right-6"
              >
                <X className="w-5 h-5" />
              </button>
              
              {/* Back Button for multi-step navigation */}
              {step > 1 && (
                <button 
                  aria-label="Back to previous step"
                  onClick={() => setStep((prev) => (prev - 1) as 1 | 2)}
                  className="absolute left-4 top-5 z-20 grid h-11 w-11 place-items-center rounded-full bg-[#14213e]/80 text-white backdrop-blur-md transition-colors hover:bg-[#14213e] focus-visible:outline-white sm:left-6"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}

              <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                <div className="flex items-center gap-2 text-sm font-medium text-lime-400 mb-2">
                  <MapPin className="w-4 h-4" />
                  {university.city}, {university.country}
                </div>
                <Drawer.Title className="font-display text-4xl md:text-6xl mb-2">
                  {step === 3 && selectedCourse ? selectedCourse.name : university.name}
                </Drawer.Title>
                <div className="flex flex-wrap items-center gap-4 text-sm opacity-90 mt-3">
                  {step === 3 && selectedCourse ? (
                    <>
                      <span className="flex items-center gap-1"><GraduationCap className="w-4 h-4" /> {selectedCourse.duration}</span>
                      <span className="flex items-center gap-1"><Globe className="w-4 h-4" /> {selectedCourse.language}</span>
                      <span className="flex items-center gap-1"><Banknote className="w-4 h-4" /> €{selectedCourse.tuition}/yr</span>
                    </>
                  ) : (
                    <>
                      <span className="flex items-center gap-1"><Globe className="w-4 h-4" /> Rank #{university.ranking}</span>
                      <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> {university.acceptanceRate}% Acceptance</span>
                      <span className="flex items-center gap-1"><Banknote className="w-4 h-4" /> €{university.tuition}/yr Avg</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {photoCredit && (
              <p className="mx-auto max-w-4xl px-6 pt-3 text-xs leading-relaxed text-[var(--text-secondary)] md:px-8">
                {photoCredit.context && <><span className="font-medium">{photoCredit.context}</span>{' · '}</>}
                Photo by <a href={photoCredit.source} target="_blank" rel="noreferrer" className="underline underline-offset-2">{photoCredit.author}</a>
                {' · '}
                {photoCredit.licenseUrl ? (
                  <a href={photoCredit.licenseUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">{photoCredit.license}</a>
                ) : <span>{photoCredit.license}</span>}
                {' · Sized and cropped for display'}
              </p>
            )}

            <div className="p-6 md:p-8 max-w-4xl mx-auto">
              {/* STEP 1: Category Selection */}
              {step === 1 && (
                <div className="space-y-6">
                  <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-lg mb-6">
                    {university.description}
                  </p>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">What do you want to study?</h3>
                  {categories.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {categories.map((category) => (
                        <button
                          key={category}
                          onClick={() => handleCategorySelect(category)}
                          className="flex items-center justify-between p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-lime-500 hover:bg-lime-50 dark:hover:bg-lime-900/10 transition-colors text-left"
                        >
                          <span className="font-semibold text-zinc-800 dark:text-zinc-200">{category}</span>
                          <ChevronRight className="w-5 h-5 text-zinc-400" />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-zinc-500">No programs data available for this university.</p>
                  )}
                </div>
              )}

              {/* STEP 2: English-Taught Course Selection */}
              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Available {selectedCategory} Programs</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6">Select a specific course to view its complete application guide, required documents, and visa process.</p>
                  
                  <div className="space-y-3">
                    {availablePrograms.map((course) => (
                      <button
                        key={course.id}
                        onClick={() => handleCourseSelect(course)}
                        className="w-full flex items-center justify-between p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-lime-500 hover:bg-lime-50 dark:hover:bg-lime-900/10 transition-all text-left group"
                      >
                        <div>
                          <h4 className="font-bold text-lg text-zinc-900 dark:text-white mb-1 group-hover:text-lime-600 dark:group-hover:text-lime-400 transition-colors">
                            {course.name}
                          </h4>
                          <div className="flex gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                            <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> {course.language}</span>
                            <span className="flex items-center gap-1"><GraduationCap className="w-3 h-3" /> {course.duration}</span>
                          </div>
                        </div>
                        <ChevronRight className="w-6 h-6 text-zinc-300 group-hover:text-lime-500 transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: Detailed Course Guide */}
              {step === 3 && selectedCourse && (
                <div className="space-y-8">
                  {selectedCourse.detailedInfo ? (
                    <Accordion.Root type="single" defaultValue="application" collapsible className="space-y-4 relative z-10">
                      
                      {/* Application Info & Steps */}
                      <Accordion.Item value="application" className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 overflow-hidden">
                        <Accordion.Header>
                          <Accordion.Trigger className="w-full flex items-center justify-between p-5 text-left font-semibold text-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-lime-100 dark:bg-lime-900/30 text-lime-600 dark:text-lime-400 rounded-xl">
                                <GraduationCap className="w-5 h-5" />
                              </div>
                              Complete Application Guide
                            </div>
                          </Accordion.Trigger>
                        </Accordion.Header>
                        <Accordion.Content className="p-5 pt-0 text-zinc-600 dark:text-zinc-300">
                          {selectedCourse.detailedInfo.applicationInfo ? (
                            <>
                              {/* Portal & Deadlines Info Box */}
                              <div className="mb-6 p-4 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-3">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                                  <div>
                                    <span className="text-xs text-zinc-500 uppercase font-semibold">Portal</span>
                                    <p className="font-medium text-zinc-900 dark:text-white">
                                      {selectedCourse.detailedInfo.applicationInfo.portalUrl ? (
                                        <a href={selectedCourse.detailedInfo.applicationInfo.portalUrl} target="_blank" rel="noreferrer" className="text-lime-600 dark:text-lime-400 hover:underline inline-flex items-center gap-1">
                                          {selectedCourse.detailedInfo.applicationInfo.portalName} <Globe className="w-3 h-3" />
                                        </a>
                                      ) : (
                                        selectedCourse.detailedInfo.applicationInfo.portalName
                                      )}
                                    </p>
                                  </div>
                                  <div className="md:text-right">
                                    <span className="text-xs text-zinc-500 uppercase font-semibold">App Fee</span>
                                    <p className="font-medium text-zinc-900 dark:text-white">{selectedCourse.detailedInfo.applicationInfo.applicationFee}</p>
                                  </div>
                                </div>
                                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
                                  <span className="text-xs text-zinc-500 uppercase font-semibold mb-1 block">Deadlines</span>
                                  <div className="flex flex-wrap gap-2">
                                    {selectedCourse.detailedInfo.applicationInfo.deadlines.map((dl, i) => (
                                      <span key={i} className="inline-block px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-md text-sm">
                                        <span className="font-medium">{dl.intake}:</span> {dl.date}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              <div className="space-y-6 relative">
                                {selectedCourse.detailedInfo.applicationInfo.steps.map((stepItem, idx) => (
                                  <div key={idx} className="flex gap-4 relative">
                                    {idx !== selectedCourse.detailedInfo.applicationInfo.steps.length - 1 && (
                                      <div className="absolute top-8 bottom-0 left-[15px] w-px bg-zinc-200 dark:bg-zinc-700" />
                                    )}
                                    <div className="w-8 h-8 rounded-full bg-white dark:bg-zinc-800 border-2 border-lime-500 flex items-center justify-center text-sm font-bold text-lime-600 dark:text-lime-400 z-10 shrink-0 mt-1">
                                      {stepItem.step}
                                    </div>
                                    <div className="pb-4 flex-1">
                                      <h4 className="font-semibold text-zinc-900 dark:text-white mb-1">{stepItem.title}</h4>
                                      <p className="text-sm leading-relaxed">{stepItem.description}</p>
                                      {stepItem.link && (
                                        <a href={stepItem.link} target="_blank" rel="noreferrer" className="inline-block mt-2 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline">
                                          Official Link &rarr;
                                        </a>
                                      )}
                                      {stepItem.crucialTip && (
                                        <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50 rounded-lg text-sm text-red-800 dark:text-red-300 flex gap-2 items-start relative">
                                          <ShieldCheck className="w-4 h-4 mt-0.5 shrink-0" />
                                          <p className="transition-all duration-300">
                                            <strong>Crucial:</strong> {stepItem.crucialTip}
                                          </p>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </>
                          ) : (
                            <div className="space-y-6 mt-4 relative">
                              {/* Fallback for old data structure */}
                              {(selectedCourse.detailedInfo as any).applicationSteps?.map((stepItem: any, idx: number) => (
                                <div key={idx} className="flex gap-4 relative">
                                  {idx !== (selectedCourse.detailedInfo as any).applicationSteps.length - 1 && (
                                    <div className="absolute top-8 bottom-0 left-[15px] w-px bg-zinc-200 dark:bg-zinc-700" />
                                  )}
                                  <div className="w-8 h-8 rounded-full bg-white dark:bg-zinc-800 border-2 border-lime-500 flex items-center justify-center text-sm font-bold text-lime-600 dark:text-lime-400 z-10 shrink-0 mt-1">
                                    {stepItem.step}
                                  </div>
                                  <div className="pb-4 flex-1">
                                    <h4 className="font-semibold text-zinc-900 dark:text-white mb-1">{stepItem.title}</h4>
                                    <p className="text-sm leading-relaxed">{stepItem.description}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </Accordion.Content>
                      </Accordion.Item>

                      {/* Documents */}
                      <Accordion.Item value="documents" className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 overflow-hidden">
                        <Accordion.Header>
                          <Accordion.Trigger className="w-full flex items-center justify-between p-5 text-left font-semibold text-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
                                <FileText className="w-5 h-5" />
                              </div>
                              Required Documents
                            </div>
                          </Accordion.Trigger>
                        </Accordion.Header>
                        <Accordion.Content className="p-5 pt-0">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                            {selectedCourse.detailedInfo.requiredDocuments.map((doc: any, idx: number) => (
                              <div key={idx} className="flex items-start gap-3 p-3 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800">
                                {typeof doc === 'string' ? (
                                  <>
                                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                    <span className="font-medium text-sm text-zinc-900 dark:text-white">{doc}</span>
                                  </>
                                ) : (
                                  <>
                                    {doc.isMandatory ? (
                                      <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                    ) : (
                                      <div className="w-5 h-5 rounded-full border-2 border-dashed border-zinc-300 dark:border-zinc-700 shrink-0 mt-0.5" />
                                    )}
                                    <div>
                                      <h4 className="font-medium text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                                        {doc.name}
                                        {!doc.isMandatory && <span className="text-[10px] uppercase tracking-wider bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-500">Optional</span>}
                                      </h4>
                                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{doc.notes}</p>
                                    </div>
                                  </>
                                )}
                              </div>
                            ))}
                          </div>
                        </Accordion.Content>
                      </Accordion.Item>

                      {/* Scholarships */}
                      <Accordion.Item value="scholarships" className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 overflow-hidden">
                        <Accordion.Header>
                          <Accordion.Trigger className="w-full flex items-center justify-between p-5 text-left font-semibold text-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl">
                                <Banknote className="w-5 h-5" />
                              </div>
                              Scholarships & Funding
                            </div>
                          </Accordion.Trigger>
                        </Accordion.Header>
                        <Accordion.Content className="p-5 pt-0">
                          <div className="space-y-4 mt-4">
                            {selectedCourse.detailedInfo.scholarships.map((schol: any, idx: number) => (
                              <div key={idx} className="p-4 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800 relative">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                                  <h4 className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
                                    {schol.name}
                                    <span className="text-xs font-medium px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-md">
                                      {schol.chance}
                                    </span>
                                  </h4>
                                  {schol.amount && (
                                    <div className="text-sm font-medium text-green-600 dark:text-green-400">
                                      {schol.amount}
                                    </div>
                                  )}
                                </div>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">{schol.description}</p>
                                {schol.deadline && (
                                  <div className="flex items-center justify-between text-xs text-zinc-500">
                                    <span>Deadline: <strong className="text-zinc-700 dark:text-zinc-300">{schol.deadline}</strong></span>
                                    {schol.link && (
                                      <a href={schol.link} target="_blank" rel="noreferrer" className="text-purple-600 hover:underline">Apply Here</a>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </Accordion.Content>
                      </Accordion.Item>

                      {/* Visa Process */}
                      <Accordion.Item value="visa" className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 overflow-hidden">
                        <Accordion.Header>
                          <Accordion.Trigger className="w-full flex items-center justify-between p-5 text-left font-semibold text-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-xl">
                                <ShieldCheck className="w-5 h-5" />
                              </div>
                              Visa Process & Pro Tips
                            </div>
                          </Accordion.Trigger>
                        </Accordion.Header>
                        <Accordion.Content className="p-5 pt-0">
                          <div className="mt-4 space-y-6">
                            
                            {(selectedCourse.detailedInfo.visaProcess as any).cost ? (
                              <>
                                {/* Visa Stats Box (New Format) */}
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                  <div className="p-3 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800 text-center">
                                    <span className="block text-xs text-zinc-500 uppercase mb-1">Financial Proof</span>
                                    <span className="font-semibold text-sm text-zinc-900 dark:text-white">{(selectedCourse.detailedInfo.visaProcess as any).financialProofRequired}</span>
                                  </div>
                                  <div className="p-3 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800 text-center">
                                    <span className="block text-xs text-zinc-500 uppercase mb-1">Processing Time</span>
                                    <span className="font-semibold text-sm text-zinc-900 dark:text-white">{(selectedCourse.detailedInfo.visaProcess as any).processingTime}</span>
                                  </div>
                                  <div className="col-span-2 md:col-span-1 p-3 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800 text-center flex flex-col justify-center">
                                    <span className="block text-xs text-zinc-500 uppercase mb-1">Visa Cost</span>
                                    <span className="font-semibold text-sm text-zinc-900 dark:text-white">{(selectedCourse.detailedInfo.visaProcess as any).cost}</span>
                                  </div>
                                </div>

                                <div>
                                  <h4 className="font-semibold text-sm uppercase tracking-wider text-zinc-500 mb-4">Granular Steps</h4>
                                  <div className="space-y-4">
                                    {selectedCourse.detailedInfo.visaProcess.steps.map((step: any, idx: number) => (
                                      <div key={idx} className="flex gap-3 text-sm">
                                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-zinc-200 dark:bg-zinc-800 text-xs font-medium shrink-0 mt-0.5">
                                          {step.step}
                                        </span>
                                        <div>
                                          <strong className="block text-zinc-900 dark:text-white">{step.title}</strong>
                                          <span className="text-zinc-600 dark:text-zinc-400">{step.description}</span>
                                          {step.link && (
                                            <a href={step.link} target="_blank" rel="noreferrer" className="block mt-1 text-xs text-orange-600 hover:underline">Link &rarr;</a>
                                          )}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </>
                            ) : (
                              <div>
                                <h4 className="font-semibold text-sm uppercase tracking-wider text-zinc-500 mb-3">Key Steps (Old Format)</h4>
                                <ul className="space-y-3">
                                  {selectedCourse.detailedInfo.visaProcess.steps.map((step: any, idx: number) => (
                                    <li key={idx} className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-zinc-200 dark:bg-zinc-800 text-xs font-medium shrink-0">
                                        {idx + 1}
                                      </span>
                                      {typeof step === 'string' ? step : step.title}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            <div className="p-5 bg-orange-50 dark:bg-orange-950/30 border border-orange-100 dark:border-orange-900/50 rounded-xl">
                              <h4 className="flex items-center gap-2 font-semibold text-orange-800 dark:text-orange-400 mb-3">
                                <Lightbulb className="w-5 h-5" /> Pro Tips to Avoid Rejection
                              </h4>
                              <ul className="space-y-2 relative">
                                {selectedCourse.detailedInfo.visaProcess.tips.map((tip: string, idx: number) => (
                                  <li key={idx} className="text-sm text-orange-800/80 dark:text-orange-300/80 leading-relaxed list-disc list-inside transition-all duration-300">
                                    {tip}
                                  </li>
                                ))}
                              </ul>
                              {(selectedCourse.detailedInfo.visaProcess as any).embassyLink && (
                                <div className="mt-4 pt-4 border-t border-orange-200 dark:border-orange-900">
                                  <a href={(selectedCourse.detailedInfo.visaProcess as any).embassyLink} target="_blank" rel="noreferrer" className="text-sm font-medium text-orange-700 dark:text-orange-500 hover:underline flex items-center gap-1">
                                    Official Embassy / VFS Link <Globe className="w-4 h-4" />
                                  </a>
                                </div>
                              )}
                            </div>
                          </div>
                        </Accordion.Content>
                      </Accordion.Item>

                      {/* Post Arrival (Optional) */}
                      {selectedCourse.detailedInfo.postArrival && (
                        <Accordion.Item value="post-arrival" className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 overflow-hidden">
                          <Accordion.Header>
                            <Accordion.Trigger className="w-full flex items-center justify-between p-5 text-left font-semibold text-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-colors">
                              <div className="flex items-center gap-3">
                                <div className="p-2 bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-xl">
                                  <MapPin className="w-5 h-5" />
                                </div>
                                Post-Arrival Guide
                              </div>
                            </Accordion.Trigger>
                          </Accordion.Header>
                          <Accordion.Content className="p-5 pt-0">
                            <div className="space-y-4 mt-4">
                              <div className="p-4 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800">
                                <h4 className="font-semibold text-sm mb-1">Housing & Accommodation</h4>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400">{selectedCourse.detailedInfo.postArrival.housingTips}</p>
                              </div>
                              <div className="p-4 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800">
                                <h4 className="font-semibold text-sm mb-1">Health Insurance</h4>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400">{selectedCourse.detailedInfo.postArrival.insurance}</p>
                              </div>
                              <div className="p-4 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800">
                                <h4 className="font-semibold text-sm mb-1">Residence Permit Process</h4>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400">{selectedCourse.detailedInfo.postArrival.residencePermit}</p>
                              </div>
                            </div>
                          </Accordion.Content>
                        </Accordion.Item>
                      )}

                    </Accordion.Root>
                  ) : (
                    <div className="p-8 text-center text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-900 rounded-2xl">
                      Detailed application guide is not available for this specific course yet.
                    </div>
                  )}

                  {/* Spacer for Mentor Popup */}
                  <div className="h-40"></div>

                  {/* Ultra-Minimal Luxury Counsel Popup */}
                  {showMentorPopup && (
                    <div className="fixed bottom-24 right-4 md:right-auto md:left-1/2 md:translate-x-[200px] w-[calc(100%-2rem)] md:w-[280px] bg-gradient-to-b from-[#fdfbf7] to-[#f4f1ea] rounded-none border-[1.5px] border-[#e6dcc8] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] z-40 animate-in slide-in-from-bottom-10 fade-in duration-500">
                      
                      <div className="p-5 relative">
                        <button onClick={() => setShowMentorPopup(false)} className="absolute top-3 right-3 text-[#a0937d] hover:text-[#5c5443] transition-colors">
                          <X className="w-4 h-4" />
                        </button>
                        
                        <div className="text-center mb-5 mt-1">
                          <div className="w-8 h-8 mx-auto border border-[#d4c8b3] rounded-full flex items-center justify-center mb-3 bg-white">
                            <ShieldCheck className="w-4 h-4 text-[#5c5443]" strokeWidth={1.5} />
                          </div>
                          <h3 className="text-[#3c362a] font-serif text-[13px] font-bold tracking-widest uppercase mb-1">
                            Counsel
                          </h3>
                          <div className="w-6 h-[1px] bg-[#d4c8b3] mx-auto my-2"></div>
                          <p className="text-[#8c7f66] text-[8px] font-serif italic tracking-[0.2em] uppercase">Private Advisory</p>
                        </div>
                        
                        <div className="space-y-3">
                          <button 
                            onClick={() => { onClose(); navigate('/ai-consultant'); }}
                            className="w-full py-3 px-2 border border-[#e6dcc8] hover:border-[#d4c8b3] transition-colors bg-white text-center shadow-sm"
                          >
                            <p className="font-serif text-[#3c362a] text-[11px] font-bold tracking-widest uppercase mb-1">Strategy Plan</p>
                            <p className="text-[9px] text-[#8c7f66] font-serif italic">Unbiased roadmap</p>
                          </button>

                          <div className="flex items-center gap-3">
                            <div className="h-[1px] flex-1 bg-[#e6dcc8]"></div>
                            <span className="text-[8px] uppercase tracking-[0.2em] text-[#a0937d] font-serif">Or</span>
                            <div className="h-[1px] flex-1 bg-[#e6dcc8]"></div>
                          </div>

                          <button 
                            onClick={() => { onClose(); navigate('/mentors'); }}
                            className="w-full py-3 px-2 border border-[#e6dcc8] hover:border-[#d4c8b3] transition-colors bg-[#faf9f6] text-center shadow-sm"
                          >
                            <p className="font-serif text-[#3c362a] text-[11px] font-bold tracking-widest uppercase mb-1">Elite Alumni</p>
                            <p className="text-[9px] text-[#8c7f66] font-serif italic mb-2">Direct guidance</p>
                            <span className="inline-block border border-[#e6dcc8] bg-white px-2 py-0.5 text-[8px] uppercase tracking-widest text-[#8c7f66] font-bold">
                              ₹299 / Session
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          
          {/* Action Bar (Sticky Bottom) */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 flex justify-end gap-3 z-50">
            <button onClick={onClose} className="px-6 py-2.5 rounded-full font-medium text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors">
              Close
            </button>
            {step === 3 && (
              <button className="px-6 py-2.5 rounded-full font-medium text-sm bg-lime-500 hover:bg-lime-600 text-zinc-950 transition-colors shadow-lg shadow-lime-500/20">
                Add to Application Tracker
              </button>
            )}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
