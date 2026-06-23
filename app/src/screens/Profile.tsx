import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { useUnlock } from '@/context/UnlockContext';
import { useAuth } from '@/context/AuthContext';
import { 
  User, Mail, Phone, MapPin, GraduationCap, 
  Award, Globe, Wallet, Clock, Settings, 
  LogOut, Sparkles, ShieldCheck, ChevronRight,
  Edit3
} from 'lucide-react';

const container: any = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const item: any = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } } };

export default function Profile() {
  const { userProfile, aiDossier } = useAppStore();
  const { isUnlocked } = useUnlock();
  const { user, logout } = useAuth();

  const displayName = user?.displayName || user?.email?.split('@')[0] || userProfile.name;
  const displayEmail = user?.email || `${displayName.toLowerCase().replace(/\s+/g, '')}@confidential.client`;

  const stats = [
    { label: '10th Score', value: `${userProfile.tenthPercent}%`, icon: Award, color: 'text-slate-900 dark:text-white', bg: 'bg-zinc-100 dark:bg-zinc-800' },
    { label: '12th Score', value: `${userProfile.twelfthPercent}%`, icon: GraduationCap, color: 'text-slate-900 dark:text-white', bg: 'bg-zinc-100 dark:bg-zinc-800' },
    { label: 'IELTS', value: userProfile.ieltsScore, icon: Globe, color: 'text-slate-900 dark:text-white', bg: 'bg-zinc-100 dark:bg-zinc-800' },
    { label: 'Budget', value: `$${userProfile.budget}k/yr`, icon: Wallet, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  ];

  return (
    <div className="min-h-screen pt-24 px-4 pb-24 bg-[#faf9f6] dark:bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header Profile Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden p-8 rounded-none border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-xl">
          
          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-none border-2 border-slate-900 dark:border-white overflow-hidden shadow-xl">
                <img src={userProfile.avatar} alt="Profile" className="w-full h-full object-cover bg-white grayscale" />
              </div>
              <button className="absolute -bottom-2 -right-2 w-10 h-10 rounded-none bg-amber-600 text-white flex items-center justify-center border-2 border-white dark:border-zinc-900 hover:bg-amber-700 transition-colors shadow-lg">
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2 justify-center md:justify-start">
                <h1 className="text-3xl font-serif font-bold text-slate-900 dark:text-white">{displayName}</h1>
                {isUnlocked ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-500 border border-amber-200 dark:border-amber-800 text-[10px] font-bold uppercase tracking-widest">
                    <ShieldCheck className="w-3.5 h-3.5" /> Private Client
                  </span>
                ) : (
                  <Link to="/pricing" className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 text-[10px] font-bold uppercase tracking-widest hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    <Sparkles className="w-3.5 h-3.5" /> Basic Access
                  </Link>
                )}
              </div>
              
              <p className="text-xs font-serif italic mb-6 text-zinc-500 dark:text-zinc-400">
                Strategy Target: {userProfile.countryPreference?.join(', ') || 'Pending Analysis'}
              </p>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-zinc-400">
                  <Mail className="w-4 h-4 text-amber-600" /> {displayEmail}
                </div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-zinc-400">
                  <MapPin className="w-4 h-4 text-amber-600" /> Location Confidential
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content: Academic Profile */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div variants={container} initial="hidden" animate="visible" className="bg-white dark:bg-zinc-950 p-8 rounded-none border border-zinc-200 dark:border-zinc-800 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)]">
              <div className="flex items-center justify-between mb-8 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <h2 className="text-[11px] font-serif font-bold uppercase tracking-widest text-slate-900 dark:text-white">Academic Index</h2>
                <Link to="/setup" className="text-[10px] font-bold uppercase tracking-widest text-amber-600 hover:text-amber-700 flex items-center gap-1">
                  Recalibrate <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                  <motion.div key={i} variants={item} className="p-5 rounded-none border border-zinc-200 dark:border-zinc-800 bg-[#faf9f6] dark:bg-zinc-900 hover:-translate-y-1 transition-all">
                    <div className={`w-10 h-10 rounded-none border border-zinc-200 dark:border-zinc-700 flex items-center justify-center mb-4 ${stat.bg} ${stat.color}`}>
                      <stat.icon className="w-4 h-4" />
                    </div>
                    <p className="text-[9px] font-bold uppercase tracking-widest mb-1 text-zinc-500">{stat.label}</p>
                    <p className={`text-xl font-serif font-bold ${stat.color === 'text-amber-600' ? 'text-amber-600' : 'text-slate-900 dark:text-white'}`}>{stat.value}</p>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8 p-6 rounded-none bg-slate-900 dark:bg-zinc-900 border border-slate-800 flex items-start gap-5">
                <div className="w-10 h-10 rounded-none border border-slate-700 bg-black flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <h3 className="text-[11px] font-serif font-bold uppercase tracking-widest mb-2 text-white">Strategy Architect Assessment</h3>
                  <p className="text-sm leading-relaxed font-serif italic text-slate-300 border-l-2 border-amber-500 pl-4">
                    {aiDossier?.executiveSummary || "Your profile requires analysis. Please recalibrate your profile to generate a strategic assessment."}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Sidebar: Settings & Preferences */}
          <div className="space-y-8">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-zinc-950 p-6 rounded-none border border-zinc-200 dark:border-zinc-800">
              <h3 className="text-[11px] font-serif font-bold uppercase tracking-widest mb-6 text-slate-900 dark:text-white border-b border-zinc-100 dark:border-zinc-800 pb-3">Strategic Preferences</h3>
              
              <div className="space-y-6">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest mb-3 text-zinc-500">Target Jurisdictions</p>
                  <div className="flex flex-wrap gap-2">
                    {userProfile.countryPreference?.map((country, i) => (
                      <span key={i} className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider border border-zinc-200 dark:border-zinc-800 bg-[#faf9f6] dark:bg-zinc-900 text-slate-900 dark:text-white">
                        {country}
                      </span>
                    ))}
                    <button onClick={() => window.location.href='/setup'} className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider border border-dashed border-zinc-300 dark:border-zinc-700 hover:border-amber-500 hover:text-amber-600 transition-colors text-zinc-500">
                      + Edit
                    </button>
                  </div>
                </div>
                
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest mb-3 text-zinc-500">Active Break (Gap Year)</p>
                  <div className="px-4 py-3 border border-zinc-200 dark:border-zinc-800 bg-[#faf9f6] dark:bg-zinc-900 flex justify-between items-center">
                    <span className="text-xs font-serif font-bold text-slate-900 dark:text-white">Status</span>
                    <span className="text-[10px] font-mono font-bold text-amber-600">{userProfile.hasGapYear ? 'CONFIRMED' : 'NEGATIVE'}</span>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="bg-white dark:bg-zinc-950 p-6 rounded-none border border-zinc-200 dark:border-zinc-800">
              <h3 className="text-[11px] font-serif font-bold uppercase tracking-widest mb-6 text-slate-900 dark:text-white border-b border-zinc-100 dark:border-zinc-800 pb-3">System Access</h3>
              
              <div className="space-y-2">
                <Link to="/settings" className="w-full flex items-center justify-between p-3 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 hover:bg-[#faf9f6] dark:hover:bg-zinc-900 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 flex items-center justify-center border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black group-hover:border-amber-500/50 transition-colors">
                      <Settings className="w-4 h-4 text-zinc-600 dark:text-zinc-400 group-hover:text-amber-600" />
                    </div>
                    <span className="text-xs font-serif font-bold text-slate-900 dark:text-white group-hover:text-amber-600 transition-colors">Configuration</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-300 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <button onClick={() => logout()} className="w-full flex items-center justify-between p-3 border border-transparent hover:border-red-200 dark:hover:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 flex items-center justify-center border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black group-hover:border-red-500/50 transition-colors">
                      <LogOut className="w-4 h-4 text-red-500" />
                    </div>
                    <span className="text-xs font-serif font-bold text-red-600 dark:text-red-400">Terminate Session</span>
                  </div>
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
