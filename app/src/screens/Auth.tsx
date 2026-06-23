import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ArrowRight, Lock, Mail, KeyRound, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { auth } from '@/lib/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail
} from 'firebase/auth';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isForgotPassword) {
      if (!email) {
        setError('Please provide your secure email to reset the access key.');
        return;
      }
      setLoading(true);
      setError('');
      setSuccess('');
      try {
        await sendPasswordResetEmail(auth, email);
        setSuccess('Reset directive issued. Please check your secure inbox.');
        setTimeout(() => setIsForgotPassword(false), 3000);
      } catch (err: any) {
        setError(err.message.replace('Firebase: ', ''));
      } finally {
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message.replace('Firebase: ', ''));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message.replace('Firebase: ', ''));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#0a0a0a] px-4 py-12 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none opacity-30 dark:opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,200,179,0.2)_0%,transparent_100%)]" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#faf9f6] to-transparent dark:from-zinc-900" />
      </div>

      <div className="w-full max-w-4xl grid md:grid-cols-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] relative z-10">
        
        {/* Left Side: Brand Context */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-[#faf9f6] dark:bg-zinc-900/50 border-r border-zinc-200 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-3 mb-16">
              <div className="w-8 h-8 bg-slate-900 dark:bg-white text-white dark:text-black flex items-center justify-center">
                <Building2 className="w-4 h-4" />
              </div>
              <span className="font-serif font-bold text-xl tracking-tight text-slate-900 dark:text-white">UniPledge</span>
            </div>
            
            <h2 className="text-3xl font-serif font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              Exclusive Advisory Network
            </h2>
            <p className="text-sm font-serif text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
              Access strictly confidential academic roadmaps, institutional capital directives, and our proprietary strategy architect.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs font-serif text-zinc-500 uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-amber-600" /> End-to-end encryption
              </div>
              <div className="flex items-center gap-3 text-xs font-serif text-zinc-500 uppercase tracking-widest">
                <Lock className="w-4 h-4 text-amber-600" /> Private client isolation
              </div>
            </div>
          </div>
          
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400">Restricted Access Portal</p>
        </div>

        {/* Right Side: Auth Form */}
        <div className="p-8 md:p-12 flex flex-col justify-center bg-white dark:bg-zinc-950 relative">
          <div className="absolute top-8 right-8">
            <button 
              onClick={() => { setIsForgotPassword(false); setIsLogin(!isLogin); setError(''); setSuccess(''); }}
              className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-slate-900 dark:hover:text-white transition-colors border-b border-transparent hover:border-slate-900 dark:hover:border-white"
            >
              {isLogin ? 'Request Access' : 'Sign In Instead'}
            </button>
          </div>

          <div className="mb-10 mt-8">
            <h1 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-2">
              {isForgotPassword ? 'Recover Access Key' : (isLogin ? 'Executive Login' : 'Client Registration')}
            </h1>
            <p className="text-xs font-serif italic text-zinc-500">
              {isForgotPassword ? 'Enter your email to receive a recovery directive.' : (isLogin ? 'Enter your credentials to access your dossier.' : 'Establish your confidential profile.')}
            </p>
          </div>

          <div className="space-y-3 mb-6">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="p-4 border border-red-500/30 bg-red-50 dark:bg-red-900/10 text-red-600 text-[11px] font-serif uppercase tracking-wider font-bold">
                  {error}
                </motion.div>
              )}
              {success && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="p-4 border border-amber-500/30 bg-amber-50 dark:bg-amber-900/10 text-amber-700 dark:text-amber-500 text-[11px] font-serif uppercase tracking-wider font-bold">
                  {success}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <form onSubmit={handleAuth} className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Secure Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="executive@example.com"
                  className="w-full pl-12 pr-4 py-4 rounded-none border border-zinc-200 dark:border-zinc-800 outline-none focus:border-slate-400 dark:focus:border-slate-500 bg-[#faf9f6] dark:bg-zinc-900 font-serif text-sm text-slate-900 dark:text-white transition-colors"
                  required 
                />
              </div>
            </div>

            {!isForgotPassword && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                <div className="flex justify-between items-center mb-2 mt-6">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500">Access Key</label>
                  {isLogin && (
                    <button 
                      type="button"
                      onClick={() => { setIsForgotPassword(true); setError(''); setSuccess(''); }}
                      className="text-[10px] font-bold uppercase tracking-widest text-amber-600 hover:text-amber-700"
                    >
                      Lost Key?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 rounded-none border border-zinc-200 dark:border-zinc-800 outline-none focus:border-slate-400 dark:focus:border-slate-500 bg-[#faf9f6] dark:bg-zinc-900 font-serif text-sm text-slate-900 dark:text-white transition-colors"
                    required={!isForgotPassword} 
                    minLength={6}
                  />
                </div>
              </motion.div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 mt-4 bg-slate-900 dark:bg-white text-white dark:text-black font-serif font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-slate-800 dark:hover:bg-zinc-200 transition-colors shadow-lg disabled:opacity-50"
            >
              {loading ? 'Processing...' : (isForgotPassword ? 'Issue Recovery Directive' : (isLogin ? 'Access Dossier' : 'Establish Profile'))}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          {!isForgotPassword && (
            <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-800">
              <button 
                type="button"
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full py-4 border border-zinc-200 dark:border-zinc-800 text-slate-900 dark:text-white font-serif font-bold text-xs uppercase tracking-[0.1em] flex items-center justify-center gap-3 hover:bg-[#faf9f6] dark:hover:bg-zinc-900 transition-colors disabled:opacity-50"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  <path d="M1 1h22v22H1z" fill="none"/>
                </svg>
                Authenticate with Google
              </button>
            </div>
          )}

          {isForgotPassword && (
            <div className="mt-8 text-center">
              <button 
                type="button"
                onClick={() => { setIsForgotPassword(false); setError(''); setSuccess(''); }}
                className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Return to Login
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
