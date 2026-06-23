import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, GraduationCap, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const navLinks = [
  { label: 'Explore', path: '/explore' },
  { label: 'Scholarships', path: '/scholarships' },
  { label: 'Exchanges', path: '/exchanges' },
  { label: 'AI Consultant', path: '/ai-consultant', isPremium: true },
  { label: 'Community', path: '/community' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  const isLanding = location.pathname === '/';

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center px-4 lg:px-8"
        style={{
          backgroundColor: scrolled ? 'rgba(232,232,227,0.95)' : 'rgba(232,232,227,0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : '1px solid transparent',
          transition: 'all 0.3s ease',
        }}
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <GraduationCap className="w-6 h-6" style={{ color: 'var(--primary-color)' }} />
            <span className="font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>UniPledge</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm font-medium relative group flex items-center gap-1.5"
                style={{ color: location.pathname === link.path ? 'var(--text-primary)' : 'var(--text-secondary)' }}
              >
                {link.label}
                {link.isPremium && (
                  <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: 'rgba(147, 51, 234, 0.1)', color: '#9333ea' }}>Pro</span>
                )}
                <span
                  className="absolute -bottom-1 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-300"
                  style={{ backgroundColor: 'var(--primary-color)' }}
                />
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-white hover:text-amber-600 transition-colors"
                >
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-black text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-slate-800 dark:hover:bg-zinc-200 transition-colors shadow-sm"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/auth"
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-white hover:text-amber-600 transition-colors"
                >
                  Client Login
                </Link>
                <Link
                  to="/auth"
                  className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-black text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-slate-800 dark:hover:bg-zinc-200 transition-colors shadow-sm"
                >
                  Request Access
                </Link>
              </>
            )}
          </div>

          <button className="lg:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
            <motion.div
              className="absolute right-0 top-0 bottom-0 w-80 p-6 pt-20 bg-[#faf9f6] dark:bg-[#0a0a0a] border-l border-zinc-200 dark:border-zinc-800"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-3 rounded-none text-[10px] font-bold uppercase tracking-widest flex items-center justify-between transition-colors ${
                      location.pathname === link.path 
                        ? 'bg-zinc-100 dark:bg-zinc-900 text-slate-900 dark:text-white' 
                        : 'text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {link.label}
                    {link.isPremium && (
                      <span className="text-[8px] uppercase font-bold px-2 py-0.5 border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-900/10 text-amber-700 dark:text-amber-500">
                        Pro
                      </span>
                    )}
                  </Link>
                ))}
                <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-col gap-3">
                  {user ? (
                    <>
                      <Link
                        to="/dashboard"
                        className="block px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-white text-center border border-zinc-200 dark:border-zinc-800"
                      >
                        Dashboard
                      </Link>
                      <button
                        onClick={logout}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] bg-slate-900 dark:bg-white text-white dark:text-black text-center"
                      >
                        <LogOut className="w-3 h-3" /> Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/auth"
                        className="block px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-white text-center border border-zinc-200 dark:border-zinc-800"
                      >
                        Client Login
                      </Link>
                      <Link
                        to="/auth"
                        className="block px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] bg-slate-900 dark:bg-white text-white dark:text-black text-center"
                      >
                        Request Access
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
