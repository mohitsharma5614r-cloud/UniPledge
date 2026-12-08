import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Plane, DollarSign, Calendar, MapPin,
  ShieldCheck, Lock, ChevronRight, Search, 
  Filter, ArrowUpRight
} from 'lucide-react';
import { useUnlock } from '@/context/UnlockContext';
import { exchangePrograms } from '@/data/exchanges';

const container: any = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const item: any = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } } };

export default function ExchangePrograms() {
  const { isUnlocked } = useUnlock();
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('All');

  const filteredPrograms = exchangePrograms.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = regionFilter === 'All' || p.country.includes(regionFilter);
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="up-shell up-interior min-h-screen">
      <div className="space-y-7">
        
        <header className="up-page-heading">
          <p className="up-label">Exchange programs</p>
          <h1 className="up-display">Go abroad for a while.</h1>
          <p>Browse funded short-term programs and check their eligibility and application deadlines.</p>
        </header>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="search"
              aria-label="Search programs or countries"
              placeholder="Search programs or countries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="up-input pl-12"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
            {['All', 'USA', 'Canada', 'Europe'].map(region => (
              <button 
                key={region}
                onClick={() => setRegionFilter(region)}
                aria-pressed={regionFilter === region}
                className="up-filter whitespace-nowrap"
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {/* Programs Grid */}
        <motion.div variants={container} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.map(program => (
            <motion.div 
              key={program.id} 
              variants={item}
              className="up-panel group flex flex-col overflow-hidden transition-colors hover:!border-[var(--up-blue)]"
            >
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="up-icon-tile">
                    <Plane className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 bg-amber-50 dark:bg-amber-900/10 text-amber-700 dark:text-amber-500 text-[9px] font-bold uppercase tracking-widest border border-amber-200 dark:border-amber-800">
                    Fully Funded
                  </span>
                </div>
                
                <h3 className="mb-2 font-display text-3xl leading-none">{program.name}</h3>
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-6">{program.provider}</p>
                
                <div className="space-y-3 mb-6 flex-1">
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="w-4 h-4 text-zinc-400" />
                    <span className="font-serif text-slate-700 dark:text-zinc-300">{program.country}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="w-4 h-4 text-zinc-400" />
                    <span className="font-serif text-slate-700 dark:text-zinc-300">{program.duration}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <DollarSign className="w-4 h-4 text-amber-600" />
                    <span className="font-serif text-amber-700 dark:text-amber-500 font-bold">{program.stipend}</span>
                  </div>
                </div>

                <p className="text-xs font-serif italic text-zinc-600 dark:text-zinc-400 line-clamp-3 mb-6">
                  {program.description}
                </p>

                <button 
                  onClick={() => setSelectedProgram(selectedProgram === program.id ? null : program.id)}
                  className="w-full flex items-center justify-between p-4 border border-zinc-200 dark:border-zinc-800 group-hover:bg-slate-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-colors"
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest">View Dossier</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Expanded Details */}
              <AnimatePresence>
                {selectedProgram === program.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-zinc-200 dark:border-zinc-800 bg-[#faf9f6] dark:bg-zinc-900 overflow-hidden"
                  >
                    <div className="p-6 space-y-6">
                      
                      {/* Eligibility */}
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-3">Eligibility Matrix</h4>
                        <ul className="space-y-2">
                          {program.eligibility.map((req, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs font-serif text-slate-700 dark:text-zinc-300">
                              <span className="text-amber-500 mt-1">•</span> {req}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Application Steps */}
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-3">Execution Roadmap</h4>
                        <div className="space-y-3 border-l border-zinc-200 dark:border-zinc-800 ml-2">
                          {program.applicationSteps.map((step, i) => (
                            <div key={i} className="relative pl-5">
                              <div className="absolute -left-[5px] top-1.5 w-2 h-2 bg-zinc-300 dark:bg-zinc-700 rounded-full" />
                              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-white mb-1">Phase {step.step}: {step.title}</p>
                              <p className="text-xs font-serif italic text-zinc-600 dark:text-zinc-400">{step.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Consultant Secret (Locked) */}
                      <div className={`p-5 border ${isUnlocked ? 'border-amber-500/50 bg-amber-50/50 dark:bg-amber-900/10' : 'border-zinc-300 dark:border-zinc-700 bg-white dark:bg-black relative overflow-hidden'}`}>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 text-amber-700 dark:text-amber-500">
                            {isUnlocked ? <ShieldCheck className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5 text-zinc-500" />}
                            Strategy Architect Secret
                          </h4>
                        </div>
                        
                        {isUnlocked ? (
                          <p className="text-sm font-serif italic leading-relaxed text-slate-800 dark:text-zinc-200">
                            "{program.consultantSecret}"
                          </p>
                        ) : (
                          <div className="relative">
                            <p className="text-sm font-serif italic leading-relaxed text-zinc-400 dark:text-zinc-600 blur-sm select-none">
                              "The selection committee looks heavily for community service. If you don't have volunteer experience, start now. They want cultural ambassadors..."
                            </p>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <Link to="/pricing" className="px-6 py-2 bg-slate-900 dark:bg-white text-white dark:text-black text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 dark:hover:bg-zinc-200 transition-colors flex items-center gap-2 shadow-xl">
                                Unlock Secrets <ArrowUpRight className="w-3 h-3" />
                              </Link>
                            </div>
                          </div>
                        )}
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
