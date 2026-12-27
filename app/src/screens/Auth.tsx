import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { FirebaseError } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import './auth.css';

type Gate = ReturnType<typeof import('@/flight/gate').createGate>;

const authCopy = {
  login: { title: 'Welcome back.', description: 'Log in to pick up where you left off.', action: 'Log in' },
  signup: { title: 'Start here.', description: 'Create your account to start planning your studies abroad.', action: 'Create account' },
  reset: { title: 'Reset your password.', description: 'Enter the email address linked to your account.', action: 'Send reset link' },
};

/** A rough guide only; Firebase decides what it accepts. */
function strength(password: string) {
  if (password.length < 6) return { level: password ? 1 : 0, label: password ? 'Too short' : 'At least six characters' };
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^\w\s]/].filter((kind) => kind.test(password)).length;
  return password.length >= 10 && kinds >= 3 ? { level: 3, label: 'Strong password' } : { level: 2, label: 'Good. Longer is stronger' };
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export default function Auth() {
  const [params] = useSearchParams();
  const { state } = useLocation();
  const modeParam = params.get('mode');
  const mode = modeParam === 'signup' || modeParam === 'reset' ? modeParam : 'login';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<{ mode: typeof mode; message: string; error: boolean } | null>(null);
  const navigate = useNavigate();
  const copy = authCopy[mode];
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const gate = useRef<Gate | null>(null);
  const isLetter = mode === 'signup';
  const wantsLetter = useRef(isLetter);
  const name = email.split('@')[0].slice(0, 22);
  const safety = strength(password);
  const visibleNotice = notice?.mode === mode ? notice : null;

  useEffect(() => {
    if (still) return;
    let cancelled = false;
    import('@/flight/gate').then(({ createGate }) => {
      if (!cancelled) gate.current = createGate(canvas.current!, slot.current!, wantsLetter.current, () => setReady(true));
    }).catch(() => { if (!cancelled) setStill(true); });
    return () => { cancelled = true; gate.current?.destroy(); gate.current = null; };
  }, [still]);

  useEffect(() => {
    wantsLetter.current = isLetter;
    gate.current?.setLetter(isLetter);
  }, [isLetter]);
  useEffect(() => { gate.current?.setName(name); }, [name, ready]);
  useEffect(() => { gate.current?.setBusy(loading); }, [loading]);

  async function completeAuth(request: () => Promise<unknown>, isReset = false) {
    setLoading(true);
    setNotice(null);

    try {
      await request();
      if (isReset) {
        setNotice({ mode, message: 'If an account exists for this address, a reset link is on its way.', error: false });
      } else {
        const from = state?.from;
        const path = from?.pathname;
        const target = typeof path === 'string' && path.startsWith('/') && !path.startsWith('//')
          ? { pathname: path, search: from.search, hash: from.hash }
          : '/dashboard';
        if (target === '/dashboard') void import('./Dashboard').catch(() => undefined);
        setLeaving(true);
        await gate.current?.depart();
        navigate(target, { replace: true });
      }
    } catch (error) {
      const code = error instanceof FirebaseError ? error.code : '';
      const message = {
        'auth/invalid-credential': 'That email and password didn’t match. Please try again.',
        'auth/email-already-in-use': 'This email is already registered. Log in or reset your password.',
        'auth/weak-password': 'Use a password with at least six characters.',
        'auth/popup-closed-by-user': 'The Google sign-in window was closed. Try again when you’re ready.',
        'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
      }[code] ?? 'We couldn’t complete that request. Please try again.';
      setNotice({ mode, message, error: true });
      gate.current?.shake();
      if (!still) card.current?.animate([0, -9, 8, -6, 4, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 420, easing: 'ease-out' });
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode === 'reset') void completeAuth(() => sendPasswordResetEmail(auth, email.trim()), true);
    else if (mode === 'signup') void completeAuth(() => createUserWithEmailAndPassword(auth, email.trim(), password));
    else void completeAuth(() => signInWithEmailAndPassword(auth, email.trim(), password));
  }

  const swap = { initial: { opacity: 0, height: 0 }, animate: { opacity: 1, height: 'auto' }, exit: { opacity: 0, height: 0 }, transition: { duration: 0.34, ease: [0.16, 1, 0.3, 1] as const } };

  return (
    <div className={`gt${ready ? ' is-ready' : ''}${still ? ' is-still' : ''}${leaving ? ' is-leaving' : ''}`}>
      <canvas ref={canvas} className="gt-canvas" aria-hidden="true" />
      <div className="up-shell gt-layout">
        <div className="gt-scene">
          <p className="gt-line" aria-hidden="true"><span><i>The world is</i></span><span><i>your campus</i></span></p>
          <div ref={slot} className="gt-slot" />
        </div>

        <motion.div className="gt-card-in" initial={{ opacity: 0, y: 44, rotateX: 10 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>
          <div ref={card} className="gt-card">
            {mode !== 'reset' && (
              <nav className="gt-tabs" aria-label="Account">
                {(['login', 'signup'] as const).map((tab) => (
                  <Link key={tab} to={tab === 'login' ? '/auth' : '/auth?mode=signup'} state={state} replace aria-current={mode === tab ? 'page' : undefined}>
                    {mode === tab && <motion.span layoutId="gt-tab" className="gt-tab" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                    <span>{tab === 'login' ? 'Log in' : 'Sign up'}</span>
                  </Link>
                ))}
              </nav>
            )}

            <motion.div key={mode} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
              <h1>{copy.title}</h1>
              <p className="gt-about">{copy.description}</p>
            </motion.div>

            <AnimatePresence initial={false}>
              {visibleNotice && (
                <motion.div key="notice" {...swap} className="overflow-hidden">
                  <p role={visibleNotice.error ? 'alert' : 'status'} className={`up-note mb-4 ${visibleNotice.error ? 'up-note-bad' : 'up-note-good'}`}>{visibleNotice.message}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} onInput={() => gate.current?.gust()}>
              <label className="up-label" htmlFor="auth-email">Email address</label>
              <div className="gt-field">
                <Mail size={18} aria-hidden="true" />
                <input id="auth-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </div>

              <AnimatePresence initial={false}>
                {mode !== 'reset' && (
                  <motion.div key="password" {...swap} className="gt-clip">
                    <div className="gt-row">
                      <label className="up-label" htmlFor="auth-password">Password</label>
                      {mode === 'login' && <Link to="/auth?mode=reset" state={state}>Forgot password?</Link>}
                    </div>
                    <div className="gt-field">
                      <LockKeyhole size={18} aria-hidden="true" />
                      <input id="auth-password" type={visible ? 'text' : 'password'} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={(event) => setPassword(event.target.value)} minLength={mode === 'signup' ? 6 : undefined} aria-describedby={mode === 'signup' ? 'auth-strength' : undefined} required />
                      <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'}>
                        {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                      </button>
                    </div>
                  </motion.div>
                )}
                {mode === 'signup' && (
                  <motion.div key="strength" {...swap} className="gt-clip">
                    <div className="gt-strength" data-level={safety.level}><span><i /></span><p id="auth-strength">{safety.label}</p></div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button type="submit" className="up-button up-button-blue gt-submit" disabled={loading} aria-busy={loading}>
                {leaving ? 'You’re in' : loading ? 'Please wait…' : copy.action} {loading && !leaving ? <span className="gt-spin" aria-hidden="true" /> : <ArrowUpRight size={17} aria-hidden="true" />}
              </button>
            </form>

            {mode !== 'reset' ? (
              <>
                <p className="gt-or">or</p>
                <button type="button" disabled={loading} onClick={() => void completeAuth(() => signInWithPopup(auth, new GoogleAuthProvider()))} className="up-button up-button-outline gt-google">
                  <GoogleMark /> Continue with Google
                </button>
              </>
            ) : (
              <p className="gt-back"><Link to="/auth" state={state}>Back to log in</Link></p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
