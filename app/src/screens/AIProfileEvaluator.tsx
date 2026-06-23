import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Target, ShieldCheck, Zap, ChevronLeft, GraduationCap, MapPin, Activity, DollarSign, Languages } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function AIProfileEvaluator() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [profile, setProfile] = useState({
    degree: '',
    country: '',
    score: '',
    budget: '',
    english: ''
  });

  const handleNext = () => setStep((s) => s + 1);
  const handlePrev = () => setStep((s) => s - 1);

  const startAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 3000);
  };

  const results = {
    ambitious: [
      { name: 'Stanford University', type: 'Private', match: '35%' },
      { name: 'MIT', type: 'Private', match: '28%' }
    ],
    target: [
      { name: 'Purdue University', type: 'Public', match: '75%' },
      { name: 'UIUC', type: 'Public', match: '68%' },
      { name: 'Texas A&M (TAMU)', type: 'Public', match: '82%' }
    ],
    safe: [
      { name: 'Arizona State University', type: 'Public', match: '95%' },
      { name: 'University of Texas at Dallas', type: 'Public', match: '90%' }
    ]
  };

  return (
    <div className="min-h-screen pt-20 px-4 pb-24" style={{ backgroundColor: 'var(--canvas)' }}>
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-[var(--surface-secondary)] transition-colors">
            <ChevronLeft className="w-5 h-5" style={{ color: 'var(--text-primary)' }} />
          </button>
          <div>
            <h1 className="text-2xl font-display font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Sparkles className="w-5 h-5 text-purple-500" />
              AI Profile Evaluator
            </h1>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Find your Safe, Target, and Ambitious universities in seconds.</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!isAnalyzing && !showResults && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="rounded-2xl p-6"
              style={{ backgroundColor: 'var(--surface)', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}
            >
              
              {/* Progress Bar */}
              <div className="flex gap-2 mb-8">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-1.5 flex-1 rounded-full transition-colors duration-300" style={{ backgroundColor: i <= step ? 'var(--primary-color)' : 'var(--border)' }} />
                ))}
              </div>

              {/* Step 1: Degree */}
              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                    <GraduationCap className="w-5 h-5 text-blue-500" /> What degree are you applying for?
                  </h2>
                  <div className="space-y-3">
                    {['Bachelors', 'Masters', 'PhD'].map((deg) => (
                      <button key={deg} onClick={() => { setProfile({ ...profile, degree: deg }); handleNext(); }}
                        className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all ${profile.degree === deg ? 'border-[var(--primary-color)] bg-[rgba(107,70,193,0.05)]' : 'border-[var(--border)] hover:border-[var(--primary-color)]'}`}
                        style={{ color: 'var(--text-primary)' }}>
                        <span className="font-semibold">{deg}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 2: Country */}
              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                    <MapPin className="w-5 h-5 text-red-500" /> Target Country?
                  </h2>
                  <div className="grid grid-cols-2 gap-3">
                    {['USA', 'Italy', 'Germany', 'UK', 'Canada', 'Australia'].map((c) => (
                      <button key={c} onClick={() => { setProfile({ ...profile, country: c }); handleNext(); }}
                        className={`w-full text-left px-4 py-4 rounded-xl border-2 transition-all ${profile.country === c ? 'border-[var(--primary-color)] bg-[rgba(107,70,193,0.05)]' : 'border-[var(--border)] hover:border-[var(--primary-color)]'}`}
                        style={{ color: 'var(--text-primary)' }}>
                        <span className="font-semibold">{c}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Academic Score */}
              {step === 3 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                    <Activity className="w-5 h-5 text-green-500" /> Academic Score (CGPA or %)
                  </h2>
                  <div className="space-y-3">
                    {['Below 60% / < 6.0 CGPA', '60% - 75% / 6.0 - 7.5 CGPA', '75% - 85% / 7.5 - 8.5 CGPA', 'Above 85% / > 8.5 CGPA'].map((s) => (
                      <button key={s} onClick={() => { setProfile({ ...profile, score: s }); handleNext(); }}
                        className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all ${profile.score === s ? 'border-[var(--primary-color)] bg-[rgba(107,70,193,0.05)]' : 'border-[var(--border)] hover:border-[var(--primary-color)]'}`}
                        style={{ color: 'var(--text-primary)' }}>
                        <span className="font-semibold text-sm">{s}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 4: English Score */}
              {step === 4 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                    <Languages className="w-5 h-5 text-yellow-500" /> English Proficiency
                  </h2>
                  <div className="space-y-3">
                    {['Not taken yet', 'IELTS < 6.5 / TOEFL < 80', 'IELTS 6.5 - 7.0 / TOEFL 80 - 100', 'IELTS > 7.0 / TOEFL > 100'].map((e) => (
                      <button key={e} onClick={() => { setProfile({ ...profile, english: e }); handleNext(); }}
                        className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all ${profile.english === e ? 'border-[var(--primary-color)] bg-[rgba(107,70,193,0.05)]' : 'border-[var(--border)] hover:border-[var(--primary-color)]'}`}
                        style={{ color: 'var(--text-primary)' }}>
                        <span className="font-semibold text-sm">{e}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 5: Budget */}
              {step === 5 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                    <DollarSign className="w-5 h-5 text-emerald-500" /> Annual Budget (Excluding Living)
                  </h2>
                  <div className="space-y-3">
                    {['Zero (Need Full Scholarship)', '₹5 - 15 Lakhs', '₹15 - 30 Lakhs', 'Above ₹30 Lakhs'].map((b) => (
                      <button key={b} onClick={() => { setProfile({ ...profile, budget: b }); startAnalysis(); }}
                        className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all border-[var(--border)] hover:border-[var(--primary-color)]`}
                        style={{ color: 'var(--text-primary)' }}>
                        <span className="font-semibold text-sm">{b}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

            </motion.div>
          )}

          {/* Analyzing Animation */}
          {isAnalyzing && (
            <motion.div key="analyzing" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-20 text-center">
              <div className="relative w-24 h-24 mb-8">
                <div className="absolute inset-0 rounded-full border-4 border-t-[var(--primary-color)] border-r-transparent border-b-[var(--primary-color)] border-l-transparent animate-spin" />
                <div className="absolute inset-2 rounded-full border-4 border-t-transparent border-r-purple-400 border-b-transparent border-l-purple-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-purple-500 animate-pulse" />
                </div>
              </div>
              <h2 className="text-xl font-display font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Analyzing your profile...</h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Matching with 2,400+ global university programs</p>
            </motion.div>
          )}

          {/* Results */}
          {showResults && !isAnalyzing && (
            <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              
              <div className="rounded-2xl p-6 bg-gradient-to-br from-purple-500 to-indigo-600 text-white shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold font-display">AI Evaluation Complete</h2>
                    <p className="text-white/80 text-sm mt-1">Based on your {profile.score} and {profile.budget} budget, here are your best bets for {profile.country}.</p>
                  </div>
                </div>
              </div>

              {/* Safe Universities */}
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2 mb-3" style={{ color: 'var(--success)' }}>
                  <ShieldCheck className="w-5 h-5" /> Safe (90%+ Chance)
                </h3>
                <div className="space-y-3">
                  {results.safe.map((uni, i) => (
                    <Link to="/explore" key={i} className="flex items-center justify-between p-4 rounded-xl border hover:border-[var(--success)] transition-colors" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
                      <div>
                        <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{uni.name}</p>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{uni.type} • High Acceptance</p>
                      </div>
                      <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">{uni.match} Match</div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Target Universities */}
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2 mb-3" style={{ color: 'var(--warning)' }}>
                  <Target className="w-5 h-5" /> Target (60-80% Chance)
                </h3>
                <div className="space-y-3">
                  {results.target.map((uni, i) => (
                    <Link to="/explore" key={i} className="flex items-center justify-between p-4 rounded-xl border hover:border-[var(--warning)] transition-colors" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
                      <div>
                        <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{uni.name}</p>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{uni.type} • Strong fit</p>
                      </div>
                      <div className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold">{uni.match} Match</div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Ambitious Universities */}
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2 mb-3" style={{ color: 'var(--danger)' }}>
                  <Zap className="w-5 h-5" /> Ambitious (Reach)
                </h3>
                <div className="space-y-3">
                  {results.ambitious.map((uni, i) => (
                    <Link to="/explore" key={i} className="flex items-center justify-between p-4 rounded-xl border hover:border-[var(--danger)] transition-colors" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
                      <div>
                        <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{uni.name}</p>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{uni.type} • Very Competitive</p>
                      </div>
                      <div className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">{uni.match} Match</div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-6 pb-8">
                <button onClick={() => { setStep(1); setShowResults(false); }} className="w-full py-4 rounded-xl font-bold border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--surface-secondary)] transition-colors">
                  Recalculate Profile
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
