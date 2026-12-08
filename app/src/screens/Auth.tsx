import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';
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

const authCopy = {
  login: { title: 'Welcome back.', description: 'Log in to pick up where you left off.', action: 'Log in' },
  signup: { title: 'Start here.', description: 'Create your account to start planning your studies abroad.', action: 'Create account' },
  reset: { title: 'Reset your password.', description: 'Enter the email address linked to your account.', action: 'Send reset link' },
};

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
  const visibleNotice = notice?.mode === mode ? notice : null;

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

  return (
    <div className="up-shell up-interior">
      <div className="up-panel mx-auto grid max-w-5xl overflow-hidden md:grid-cols-[0.86fr_1fr]">
        <aside className="relative hidden min-h-[550px] flex-col justify-end overflow-hidden bg-[#14213e] p-9 text-white md:flex lg:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-20 grid aspect-square w-[34rem] place-items-center rounded-full border border-[#829bd5]/35 bg-[#1d315d]">
            <div className="grid aspect-square w-[75%] place-items-center rounded-full border border-[#829bd5]/35">
              <div className="grid aspect-square w-[64%] place-items-center rounded-full border border-[#829bd5]/35">
                <Compass size={94} strokeWidth={0.65} className="rotate-12 text-[#aebfec]" />
              </div>
            </div>
          </div>
          <div className="relative">
            <p className="font-display text-5xl leading-[0.95] lg:text-6xl">The world is<br /><em className="text-[#d3ddff]">your campus.</em></p>
          </div>
        </aside>

        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
          <p className="up-label mb-3 text-[var(--up-blue)]">Your UniPledge workspace</p>
          <h1 className="up-display !text-[clamp(42px,5vw,67px)]">{copy.title}</h1>
          <p className="mb-6 mt-3 text-sm text-[var(--up-graphite)]">{copy.description}</p>

          {visibleNotice && (
            <p role={visibleNotice.error ? 'alert' : 'status'} className={`mb-4 rounded-xl border p-3 text-sm ${visibleNotice.error ? 'border-red-200 bg-red-50 text-red-800' : 'border-green-200 bg-green-50 text-green-800'}`}>
              {visibleNotice.message}
            </p>
          )}

          <form onSubmit={handleSubmit} className="grid gap-3">
            <label className="up-label" htmlFor="auth-email">Email address</label>
            <input className="up-input" id="auth-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />

            {mode !== 'reset' && (
              <>
                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                  <label className="up-label" htmlFor="auth-password">Password</label>
                  {mode === 'login' && <Link to="/auth?mode=reset" state={state} className="text-xs text-[var(--up-blue)] underline underline-offset-2">Forgot password?</Link>}
                </div>
                <input className="up-input" id="auth-password" type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={(event) => setPassword(event.target.value)} minLength={mode === 'signup' ? 6 : undefined} required />
              </>
            )}

            <button type="submit" className="up-button up-button-blue mt-2" disabled={loading}>
              {loading ? 'Please wait…' : copy.action} <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </form>

          {mode !== 'reset' && (
            <button type="button" disabled={loading} onClick={() => void completeAuth(() => signInWithPopup(auth, new GoogleAuthProvider()))} className="up-button up-button-outline mt-3">
              Continue with Google
            </button>
          )}

          <p className="mt-5 text-center text-sm text-[var(--up-graphite)]">
            {mode === 'login' ? (
              <>New to UniPledge? <Link to="/auth?mode=signup" state={state} className="text-[var(--up-blue)] underline underline-offset-2">Create an account</Link></>
            ) : (
              <Link to="/auth" state={state} className="text-[var(--up-blue)] underline underline-offset-2">Back to log in</Link>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
