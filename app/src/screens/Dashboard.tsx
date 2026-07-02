import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FileText, Plane, Trophy, Home, Search, Sparkles, User, FileCheck, Mic, ArrowRight, Bell, Activity, ChevronRight, BrainCircuit, ShieldAlert, Globe, PlaneTakeoff, CreditCard, MapPin, ShieldCheck, Terminal, Cpu } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useUnlock } from '@/context/UnlockContext';
import { useAuth } from '@/context/AuthContext';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const container: any = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const item: any = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } } };

export default function Dashboard() {
  const { userProfile, aiDossier, applications, bookmarks } = useAppStore();
  const { isUnlocked } = useUnlock();
  const { user } = useAuth();
  const navigate = useNavigate();

  const displayName = user?.displayName || user?.email?.split('@')[0] || userProfile.name;

  // Real data calculations
  const activeAppCount = applications.length;
  const visaStatus = aiDossier?.visaProbability || 'Awaiting Profile Analysis';
  const fundingText = aiDossier && aiDossier.topScholarships.length > 0 ? aiDossier.topScholarships[0].name : 'No active matches';
  const savedHousingCount = bookmarks.filter(b => b.type === 'housing').length;

  const statusCards = [
    { icon: FileText, label: 'Active Applications', value: activeAppCount.toString().padStart(2, '0'), badge: activeAppCount > 0 ? 'Tracking Active' : 'No Actions', borderColor: 'border-slate-800 dark:border-slate-300', bg: 'bg-slate-50 dark:bg-slate-900', textColor: 'text-slate-900 dark:text-white' },
    { icon: Plane, label: 'Visa Clearance', value: 'Probability', badge: visaStatus.substring(0, 25) + '...', borderColor: 'border-amber-600/50', bg: 'bg-[#faf9f6] dark:bg-zinc-900', textColor: 'text-amber-700 dark:text-amber-500' },
    { icon: Trophy, label: 'Top Funding Match', value: 'Scholarships', badge: fundingText.substring(0, 25) + (fundingText.length > 25 ? '...' : ''), borderColor: 'border-zinc-200 dark:border-zinc-800', bg: 'bg-white dark:bg-zinc-950', textColor: 'text-zinc-900 dark:text-white' },
    { icon: Home, label: 'Housing Dossier', value: `${savedHousingCount.toString().padStart(2, '0')} Saved`, badge: 'Pending Verification', borderColor: 'border-zinc-200 dark:border-zinc-800', bg: 'bg-white dark:bg-zinc-950', textColor: 'text-zinc-900 dark:text-white' },
  ];

  const quickActions = [
    { icon: FileCheck, label: 'Strategy Architect', desc: 'Automated SOP & execution roadmap', path: '/ai-consultant' },
    { icon: Search, label: 'University Index', desc: 'Explore unbiased global options', path: '/explore' },
    { icon: Globe, label: 'Global Exchanges', desc: 'Fully funded short-term mobility', path: '/exchanges' },
    { icon: Trophy, label: 'Capital Advisory', desc: 'Secure exclusive funding', path: '/scholarships' },
  ];

  const [activities, setActivities] = useState<any[]>([
    { title: 'System Initialized. Awaiting directives.', time: 'Just now', icon: Activity },
  ]);

  useEffect(() => {
    async function fetchDossiers() {
      if (!user) return;
      try {
        const q = query(
          collection(db, 'dossiers'),
          where('uid', '==', user.uid),
          orderBy('createdAt', 'desc'),
          limit(5)
        );
        const snapshot = await getDocs(q);
        const docs = snapshot.docs.map(doc => {
          const data = doc.data();
          const date = data.createdAt ? data.createdAt.toDate().toLocaleDateString() : 'Recently';
          return {
            title: `Strategy Architect generated dossier for ${data.uniName || 'University'}`,
            time: date,
            icon: FileText
          };
        });
        if (docs.length > 0) {
          setActivities(docs);
        }
      } catch (err) {
        console.error("Failed to fetch dossiers", err);
      }
    }
    fetchDossiers();
  }, [user]);

  return (
    <div className="min-h-screen pt-24 px-4 pb-24 bg-white dark:bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-2">Confidential Client Dossier</div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white tracking-tight">
              Executive Overview for {displayName}
            </h1>
            {!isUnlocked && (
              <Link to="/pricing" className="inline-flex items-center gap-2 mt-5 px-4 py-2 border border-amber-500/50 text-amber-700 dark:text-amber-500 bg-white dark:bg-black rounded-none text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-amber-50 dark:hover:bg-zinc-900 transition-colors">
                <Sparkles className="w-3.5 h-3.5" /> Elevate to Private Client
              </Link>
            )}
          </div>
          <div className="flex gap-4">
            <button className="w-12 h-12 rounded-none border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors relative bg-white dark:bg-black">
              <Bell className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
              <span className="absolute top-3 right-3 w-2 h-2 bg-amber-500 rounded-full"></span>
            </button>
            <Link to="/profile" className="w-12 h-12 rounded-none border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors overflow-hidden">
              <img src={userProfile.avatar} alt="Profile" className="w-full h-full object-cover grayscale opacity-90" />
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">

            {/* Strategy Insight Box */}
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
              className="p-8 rounded-none border border-slate-800 dark:border-slate-500 bg-slate-900 text-white shadow-xl relative overflow-hidden">

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-white text-[10px] font-serif italic tracking-[0.1em] mb-5 border border-white/20">
                  <FileCheck className="w-3.5 h-3.5" /> AI Strategy Architect Insight
                </div>

                {/* GOD-MODE AUTO-APPLY ENGINE */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                  className="mt-6 p-8 border border-[#00ff41]/50 bg-black relative overflow-hidden group mb-8 shadow-[0_0_30px_rgba(0,255,65,0.1)]">
                  <div className="absolute inset-0 bg-[#00ff41]/5 group-hover:bg-[#00ff41]/10 transition-colors" />
                  <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #00ff41 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Terminal className="w-5 h-5 text-[#00ff41]" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#00ff41] animate-pulse">God-Mode Access</span>
                      </div>
                      <h3 className="font-mono text-2xl text-white mb-2 tracking-tight">AI Auto-Apply Engine</h3>
                      <p className="text-sm text-zinc-400 font-serif max-w-xl">
                        Automatically inject your profile data, bypass university captchas, and submit targeted applications directly to admissions servers.
                      </p>
                    </div>
                    <Link to="/auto-apply" className="px-8 py-4 bg-[#00ff41] text-black font-bold uppercase tracking-widest text-[10px] hover:bg-[#00ff41]/80 transition-colors flex items-center gap-2 shrink-0 shadow-[0_0_20px_rgba(0,255,65,0.4)]">
                      <Cpu className="w-4 h-4" /> Initialize Engine
                    </Link>
                  </div>
                </motion.div>

                {aiDossier ? (
                  <>
                    <h2 className="text-2xl font-serif font-bold mb-3">Target Confirmed: {userProfile.countryPreference.join(', ').toUpperCase()}</h2>
                    <p className="text-sm max-w-xl leading-relaxed mb-8 text-slate-300 font-light border-l-2 border-amber-500 pl-4 italic">
                      "{aiDossier.executiveSummary}"
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <Link to="/ai-consultant" className="px-6 py-3 bg-white text-slate-900 border border-slate-900 font-serif font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-slate-100 transition-colors">
                        Generate Target SOP <ArrowRight className="w-4 h-4" />
                      </Link>
                      <button onClick={() => navigate('/setup')} className="px-6 py-3 border border-slate-700 text-white font-serif font-bold text-xs uppercase tracking-widest hover:bg-slate-800 transition-colors">
                        Recalibrate Profile
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="text-2xl font-serif font-bold mb-3 text-amber-500">Profile Incomplete</h2>
                    <p className="text-sm max-w-xl leading-relaxed mb-8 text-slate-300 font-light">
                      Your strategic dossier is currently empty. Run the initial targeting analysis to allow the Strategy Architect to build your roadmap.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <button onClick={() => navigate('/setup')} className="px-6 py-3 bg-white text-slate-900 border border-slate-900 font-serif font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-slate-100 transition-colors">
                        Start Initial Analysis <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>

            {/* Status Grid */}
            <motion.div variants={container} initial="hidden" animate="visible" className="grid grid-cols-2 gap-4">
              {statusCards.map((card, i) => (
                <motion.div key={i} variants={item} className={`p-6 rounded-none border-t-[3px] border-b border-x ${card.borderColor} ${card.bg} hover:-translate-y-1 transition-transform cursor-pointer`}>
                  <div className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-700 flex items-center justify-center mb-5 bg-white dark:bg-black">
                    <card.icon className={`w-4 h-4 ${card.textColor}`} />
                  </div>
                  <p className="text-[10px] font-serif italic tracking-[0.1em] text-zinc-500 dark:text-zinc-400 mb-2">{card.label}</p>
                  <h3 className={`text-xl font-serif font-bold mb-3 ${card.textColor}`}>{card.value}</h3>
                  <span className="inline-block px-2 py-1 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black text-[9px] font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
                    {card.badge}
                  </span>
                </motion.div>
              ))}
            </motion.div>

          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">

            {/* Quick Actions Grid */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="p-6 rounded-none border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
              <h3 className="text-[11px] font-serif font-bold uppercase tracking-widest mb-6 text-zinc-800 dark:text-zinc-200">Execution Tools</h3>
              <div className="grid grid-cols-1 gap-2">
                {quickActions.map((action, i) => (
                  <Link key={i} to={action.path} className="flex items-center gap-4 p-3 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 hover:bg-[#faf9f6] dark:hover:bg-zinc-900 transition-all group">
                    <div className="w-10 h-10 rounded-none border border-zinc-200 dark:border-zinc-800 flex items-center justify-center flex-shrink-0 bg-white dark:bg-black text-zinc-800 dark:text-zinc-200">
                      <action.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-serif font-bold text-zinc-900 dark:text-white group-hover:text-amber-600 transition-colors uppercase tracking-widest">{action.label}</p>
                      <p className="text-[10px] text-zinc-500 font-serif italic mt-0.5">{action.desc}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-300 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Global Travel & Logistics (Travelpayouts Integration) */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }} className="p-6 rounded-none border border-zinc-200 dark:border-zinc-800 bg-[#faf9f6] dark:bg-zinc-900">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[11px] font-serif font-bold uppercase tracking-widest text-slate-900 dark:text-white">Global Logistics Hub</h3>
                <Globe className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="space-y-3">
                <a href="https://www.makemytrip.com/flights/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black hover:bg-zinc-50 dark:hover:bg-zinc-950 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <PlaneTakeoff className="w-4 h-4 text-slate-900 dark:text-zinc-400 group-hover:text-emerald-500 transition-colors" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white font-serif">Book Global Flights</span>
                  </div>
                  <button className="text-[9px] font-bold uppercase tracking-widest text-emerald-600">Open <ChevronRight className="w-3 h-3 inline" /></button>
                </a>
                
                <div className="flex items-center justify-between p-3 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black hover:bg-zinc-50 dark:hover:bg-zinc-950 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-slate-900 dark:text-zinc-400 group-hover:text-amber-500 transition-colors" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white font-serif">Secure Accommodation</span>
                  </div>
                  <button className="text-[9px] font-bold uppercase tracking-widest text-amber-600">Pending</button>
                </div>
                
                <div className="flex items-center justify-between p-3 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black hover:bg-zinc-50 dark:hover:bg-zinc-950 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-4 h-4 text-slate-900 dark:text-zinc-400 group-hover:text-indigo-500 transition-colors" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white font-serif">Forex & Blocked Account</span>
                  </div>
                  <button className="text-[9px] font-bold uppercase tracking-widest text-indigo-600">Pending</button>
                </div>
              </div>
            </motion.div>

            {/* Recent Activity Timeline */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="p-6 rounded-none border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
              <div className="flex items-center justify-between mb-8 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <h3 className="text-[11px] font-serif font-bold uppercase tracking-widest text-zinc-800 dark:text-zinc-200">Recent Briefings</h3>
                <Link to="#" className="text-[10px] font-bold text-amber-600 hover:text-amber-700 tracking-wider uppercase">View Log</Link>
              </div>
              <div className="space-y-6">
                {activities.map((act, i) => (
                  <div key={i} className="flex gap-5 relative">
                    {i !== activities.length - 1 && <div className="absolute left-4 top-10 bottom-[-24px] w-[1px] bg-zinc-200 dark:bg-zinc-800" />}
                    <div className="w-8 h-8 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center flex-shrink-0 z-10 bg-white dark:bg-black text-zinc-600 dark:text-zinc-400">
                      <act.icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="pt-1">
                      <p className="text-sm font-serif text-zinc-900 dark:text-zinc-100">{act.title}</p>
                      <p className="text-[10px] uppercase tracking-widest font-bold mt-1.5 text-zinc-400">{act.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </div>
  );
}
