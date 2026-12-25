import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plane, Wallet, Calendar, MapPin, Lightbulb, Lock, ChevronDown, Search, ArrowUpRight, Check } from 'lucide-react';
import { useUnlock } from '@/context/UnlockContext';
import { exchangePrograms } from '@/data/exchanges';
import PageIntro from '@/components/PageIntro';

export default function ExchangePrograms() {
  const { isUnlocked } = useUnlock();
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('All');

  const query = searchQuery.toLowerCase();
  const filteredPrograms = exchangePrograms.filter((program) => {
    const matchesSearch = program.name.toLowerCase().includes(query) || program.country.toLowerCase().includes(query);
    return matchesSearch && (regionFilter === 'All' || program.country.includes(regionFilter));
  });

  return (
    <div className="up-shell up-interior min-h-screen">
      <PageIntro label="Exchange programs" title="Go abroad for a while." description="Browse funded short-term programs and check their eligibility and application deadlines." tone="navy" />

      <div className="up-panel mb-6 flex flex-col gap-4 p-4 sm:p-5 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search size={19} className="pointer-events-none absolute left-4 top-[15px] text-[var(--up-blue)]" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search programs or countries"
            placeholder="Search programs or countries"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="up-input pl-12"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Region">
          {['All', 'USA', 'Canada', 'Europe'].map((region) => (
            <button type="button" key={region} onClick={() => setRegionFilter(region)} aria-pressed={regionFilter === region} className="up-filter">
              {region}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredPrograms.map((program, index) => {
          const isOpen = selectedProgram === program.id;
          return (
            <motion.article
              key={program.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="up-panel overflow-hidden"
            >
              <div className="p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="up-icon-tile"><Plane size={20} aria-hidden="true" /></span>
                  <span className="up-badge up-badge-good">Fully funded</span>
                </div>

                <h2 className="up-title up-title-lg">{program.name}</h2>
                <p className="mt-1 text-sm text-[var(--up-graphite)]">{program.provider}</p>

                <div className="my-5 space-y-2.5 border-y border-[var(--up-rule)] py-4">
                  <p className="up-meta"><MapPin size={17} aria-hidden="true" /> {program.country}</p>
                  <p className="up-meta"><Calendar size={17} aria-hidden="true" /> {program.duration}</p>
                  <p className="up-meta font-semibold !text-[var(--up-ink)]"><Wallet size={17} aria-hidden="true" /> {program.stipend}</p>
                </div>

                <p className="mb-5 text-sm leading-relaxed text-[var(--up-graphite)]">{program.description}</p>

                <button type="button" aria-expanded={isOpen} onClick={() => setSelectedProgram(isOpen ? null : program.id)} className={`up-button w-full ${isOpen ? 'up-button-dark' : 'up-button-outline'}`}>
                  {isOpen ? 'Hide details' : 'View details'}
                  <ChevronDown size={17} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
              </div>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-[var(--up-rule)] bg-[#f7faff]"
                  >
                    <div className="space-y-6 p-5 sm:p-6">
                      <section>
                        <h3 className="up-title mb-3 !text-base">Who can apply</h3>
                        <ul className="space-y-2">
                          {program.eligibility.map((requirement) => (
                            <li key={requirement} className="up-meta"><Check size={17} aria-hidden="true" /> {requirement}</li>
                          ))}
                        </ul>
                      </section>

                      <section>
                        <h3 className="up-title mb-3 !text-base">How to apply</h3>
                        <ol className="space-y-4">
                          {program.applicationSteps.map((step) => (
                            <li key={step.step} className="flex gap-3">
                              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--up-blue-soft)] text-sm font-bold text-[var(--up-blue)]">{step.step}</span>
                              <div>
                                <p className="text-sm font-semibold text-[var(--up-ink)]">{step.title}</p>
                                <p className="mt-0.5 text-sm text-[var(--up-graphite)]">{step.description}</p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </section>

                      {isUnlocked ? (
                        <div className="up-note up-note-warn">
                          <p className="mb-1 flex items-center gap-2 font-semibold"><Lightbulb size={17} aria-hidden="true" /> Application tip</p>
                          <p>{program.consultantSecret}</p>
                        </div>
                      ) : (
                        <div className="up-note">
                          <p className="mb-1 flex items-center gap-2 font-semibold text-[var(--up-ink)]"><Lock size={16} aria-hidden="true" /> Application tip</p>
                          <p>Insider advice for this program is included with the paid plan.</p>
                          <Link to="/pricing" className="up-button up-button-blue mt-4 w-full">View plans <ArrowUpRight size={16} aria-hidden="true" /></Link>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>

      {filteredPrograms.length === 0 && (
        <div className="up-panel p-8 text-center sm:p-12">
          <h2 className="up-section-title">No matching programs</h2>
          <p className="mt-2 text-sm text-[var(--up-graphite)]">Try another country or clear your search.</p>
          <button type="button" className="up-button up-button-outline mt-5" onClick={() => { setSearchQuery(''); setRegionFilter('All'); }}>Clear search</button>
        </div>
      )}
    </div>
  );
}
