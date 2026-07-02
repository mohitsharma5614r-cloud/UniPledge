import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FileText, Plane, Trophy, Home, Search, Sparkles, FileCheck, ArrowRight, Bell, Activity, ChevronRight, Globe, PlaneTakeoff, CreditCard, MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useUnlock } from '@/context/UnlockContext';
import { useAuth } from '@/context/AuthContext';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const container: any = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const item: any = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } } };

// Minimalist Sparkline SVG Component
const Sparkline = ({ color = "#f59e0b" }: { color?: string }) => (
  <svg viewBox="0 0 100 30" className="w-full h-8 mt-4 overflow-visible">
    <motion.path
      d="M0 25 Q15 20 25 15 T50 10 T75 5 T100 0"
      fill="none"
      stroke={color}
      strokeWidth="2"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    />
    <motion.circle cx="100" cy="0" r="3" fill={color} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} />
  </svg>
);

// Minimalist Circular Progress Component
const CircularProgress = ({ progress, color = "#10b981" }: { progress: number, color?: string }) => (
  <div className="relative w-12 h-12 flex items-center justify-center">
    <svg className="w-full h-full transform -rotate-90">
      <circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,0.1)" strokeWidth="3" fill="none" />
      <motion.circle
        cx="24" cy="24" r="20"
        stroke={color} strokeWidth="3" fill="none" strokeDasharray="125"
        initial={{ strokeDashoffset: 125 }}
        animate={{ strokeDashoffset: 125 - (125 * progress) / 100 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        strokeLinecap="round"
      />
    </svg>
    <span className="absolute text-[10px] font-bold text-white">{progress}%</span>
  </div>
);

export default function Dashboard() {
  const { userProfile, aiDossier, applications, bookmarks } = useAppStore();
  const { isUnlocked } = useUnlock();
  const { user } = useAuth();
  const navigate = useNavigate();

  const displayName = user?.displayName || user?.email?.split('@')[0] || userProfile.name;

  const activeAppCount = applications.length;
  const visaStatus = aiDossier?.visaProbability || 'Awaiting Analysis';
  const fundingText = aiDossier && aiDossier.topScholarships.length > 0 ? aiDossier.topScholarships[0].name : 'No active matches';
  const savedHousingCount = bookmarks.filter(b => b.type === 'housing').length;

  const quickActions = [
    { icon: FileCheck, label: 'Strategy Architect', desc: 'AI Roadmapping', path: '/ai-consultant' },
    { icon: Search, label: 'University Index', desc: 'Global Options', path: '/explore' },
    { icon: Globe, label: 'Global Exchanges', desc: 'Short-term mobility', path: '/exchanges' },
    { icon: Trophy, label: 'Capital Advisory', desc: 'Exclusive funding', path: '/scholarships' },
  ];

  const [activities, setActivities] = useState<any[]>([
    { title: 'System Initialized', time: 'Just now', icon: Activity },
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
            title: `Strategy Architect dossier: ${data.uniName || 'University'}`,
            time: date,
            icon: FileText
          };
        });
        if (docs.length > 0) setActivities(docs);
      } catch (err) {
        console.error("Failed to fetch dossiers", err);
      }
    }
    fetchDossiers();
  }, [user]);

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 px-4 pb-24 relative overflow-hidden">
      
      {/* Dynamic Background */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-amber-900/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto space-y-8 relative z-10">

        {/* Header Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                Confidential Client Portal
              </span>
              {!isUnlocked && (
                <Link to="/pricing" className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] text-amber-500 flex items-center gap-1 hover:bg-amber-500/20 transition-colors">
                  <Sparkles className="w-3 h-3" /> Upgrade
                </Link>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Welcome back, <span className="text-zinc-400">{displayName}</span>
            </h1>
          </div>
          
          <div className="flex gap-4">
            <button className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors relative bg-black/20 backdrop-blur-xl">
              <Bell className="w-5 h-5 text-zinc-300" />
              <span className="absolute top-3 right-3 w-2 h-2 bg-amber-500 rounded-full shadow-[0_0_10px_#f59e0b]"></span>
            </button>
            <Link to="/profile" className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors overflow-hidden relative group">
              <img src={userProfile.avatar} alt="Profile" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl"></div>
            </Link>
          </div>
        </motion.div>

        {/* BENTO BOX GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* LEFT COLUMN (Spans 8) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Main AI Strategy Hero Card */}
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
              className="p-8 md:p-10 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
              
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-amber-500" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Architect AI Core</span>
                </div>

                {aiDossier ? (
                  <>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-white">Target: {userProfile.countryPreference.join(', ').toUpperCase()}</h2>
                    <p className="text-base max-w-2xl leading-relaxed mb-10 text-zinc-400 font-light border-l border-white/10 pl-5">
                      "{aiDossier.executiveSummary}"
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <Link to="/ai-consultant" className="px-6 py-4 bg-white text-black rounded-2xl font-bold text-xs uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-zinc-200 transition-transform hover:scale-[1.02] active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                        Generate Target SOP <ArrowUpRight className="w-4 h-4" />
                      </Link>
                      <button onClick={() => navigate('/setup')} className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-bold text-xs uppercase tracking-[0.2em] hover:bg-white/10 transition-colors">
                        Recalibrate
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-white">Profile Calibration Required</h2>
                    <p className="text-base max-w-2xl leading-relaxed mb-10 text-zinc-400 font-light border-l border-white/10 pl-5">
                      Your strategic dossier is pending. Initialize the AI analysis engine to construct your Ivy-League execution roadmap.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <button onClick={() => navigate('/setup')} className="px-6 py-4 bg-amber-500 text-black rounded-2xl font-bold text-xs uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-amber-400 transition-transform hover:scale-[1.02] active:scale-95 shadow-[0_0_30px_rgba(245,158,11,0.2)]">
                        Initialize Engine <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>

            {/* 4 Status Cards (Grid of 2x2) */}
            <motion.div variants={container} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Card 1: Applications */}
              <motion.div variants={item} className="p-6 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl hover:bg-white/[0.04] transition-colors relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full" />
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <FileText className="w-4 h-4 text-zinc-300" />
                  </div>
                  <span className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[9px] font-bold uppercase tracking-widest text-zinc-400">
                    Active
                  </span>
                </div>
                <h3 className="text-3xl font-serif font-bold text-white mb-1">{activeAppCount.toString().padStart(2, '0')}</h3>
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Applications Tracked</p>
                <Sparkline color="#3b82f6" />
              </motion.div>

              {/* Card 2: Visa */}
              <motion.div variants={item} className="p-6 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl hover:bg-white/[0.04] transition-colors relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full" />
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <Plane className="w-4 h-4 text-emerald-400" />
                  </div>
                  <CircularProgress progress={85} color="#10b981" />
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-1 truncate">{visaStatus}</h3>
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Clearance Probability</p>
              </motion.div>

              {/* Card 3: Funding */}
              <motion.div variants={item} className="p-6 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl hover:bg-white/[0.04] transition-colors relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full" />
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <Trophy className="w-4 h-4 text-amber-400" />
                  </div>
                  <span className="px-2 py-1 bg-amber-500/10 border border-amber-500/20 rounded-md text-[9px] font-bold uppercase tracking-widest text-amber-500">
                    Match Found
                  </span>
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-1 truncate">{fundingText}</h3>
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Top Scholarship Match</p>
              </motion.div>

              {/* Card 4: Housing */}
              <motion.div variants={item} className="p-6 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl hover:bg-white/[0.04] transition-colors relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl rounded-full" />
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <Home className="w-4 h-4 text-purple-400" />
                  </div>
                  <CircularProgress progress={35} color="#a855f7" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-white mb-1">{savedHousingCount.toString().padStart(2, '0')}</h3>
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Housing Dossiers Saved</p>
              </motion.div>

            </motion.div>
          </div>

          {/* RIGHT COLUMN (Spans 4) */}
          <div className="lg:col-span-4 flex flex-col gap-6">

            {/* Execution Tools */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} 
              className="p-6 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl flex flex-col h-full">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-6 text-zinc-400">Execution Tools</h3>
              
              <div className="flex flex-col gap-2">
                {quickActions.map((action, i) => (
                  <Link key={i} to={action.path} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all group">
                    <div className="w-10 h-10 rounded-xl bg-black/50 border border-white/10 flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:scale-110 transition-all">
                      <action.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-zinc-200 group-hover:text-white transition-colors">{action.label}</p>
                      <p className="text-[10px] text-zinc-500 font-serif italic mt-1">{action.desc}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-300 group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Global Logistics (Travelpayouts) */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} 
              className="p-6 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Logistics Hub</h3>
                  <Globe className="w-4 h-4 text-blue-400" />
                </div>
                
                <div className="space-y-3">
                  <a href="https://www.makemytrip.com/flights/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group/link">
                    <div className="flex items-center gap-3">
                      <PlaneTakeoff className="w-4 h-4 text-zinc-400 group-hover/link:text-blue-400 transition-colors" />
                      <span className="text-xs font-bold text-zinc-200 group-hover/link:text-white">Book Flights</span>
                    </div>
                    <ArrowUpRight className="w-3 h-3 text-zinc-500 group-hover/link:text-blue-400" />
                  </a>
                  
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 opacity-50 cursor-not-allowed">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-zinc-500" />
                      <span className="text-xs font-bold text-zinc-400">Accommodations</span>
                    </div>
                    <span className="text-[8px] font-bold uppercase tracking-widest text-zinc-500">Soon</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </div>
  );
}
