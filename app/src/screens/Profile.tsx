import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, ChevronRight, GraduationCap, Globe, LogOut, Mail, Settings, ShieldCheck, Sparkles, Wallet } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useUnlock } from '@/context/UnlockContext';
import { useAuth } from '@/context/AuthContext';
import AccountAvatar from '@/components/AccountAvatar';

export default function Profile() {
  const { userProfile, aiDossier } = useAppStore();
  const { isUnlocked } = useUnlock();
  const { user, logout } = useAuth();
  const displayName = user?.displayName || user?.email?.split('@')[0] || userProfile.name;
  const preferredCountries = userProfile.countryPreference ?? [];

  const stats = [
    { label: '10th grade', value: `${userProfile.tenthPercent}%`, icon: Award },
    { label: '12th grade', value: `${userProfile.twelfthPercent}%`, icon: GraduationCap },
    { label: 'IELTS', value: userProfile.ieltsScore, icon: Globe },
    { label: 'Annual budget', value: `$${userProfile.budget}k`, icon: Wallet },
  ];

  return (
    <div className="up-shell up-interior">
      <header className="up-page-intro-navy mb-6 flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex w-full min-w-0 items-center gap-3 sm:gap-5 md:w-auto md:flex-1">
          <AccountAvatar src={userProfile.avatar} name={displayName} className="h-14 w-14 border-2 border-white/40 sm:h-20 sm:w-20" />
          <div className="min-w-0 flex-1">
            <p className="up-label mb-2">Your UniPledge profile</p>
            <h1 className="up-display break-words !text-[clamp(39px,5vw,68px)]">{displayName}</h1>
            {user?.email && <p className="mt-2 flex min-w-0 items-center gap-2 text-sm text-[#dce5fc]"><Mail size={15} className="shrink-0" aria-hidden="true" /><span className="min-w-0 break-words">{user.email}</span></p>}
          </div>
        </div>
        <Link to={isUnlocked ? '/settings' : '/pricing'} className="up-button shrink-0 bg-[#fffaf3] text-[#0a1640] hover:bg-[#dce5fc]">
          <ShieldCheck size={17} aria-hidden="true" /> {isUnlocked ? 'Private client plan' : 'View plans'}
        </Link>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <section className="up-panel p-5 sm:p-7" aria-labelledby="profile-academic">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 id="profile-academic" className="up-section-title">Academic profile</h2>
            <Link to="/setup" className="up-text-link">Edit study profile <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} className="min-w-0 rounded-2xl border bg-[var(--up-paper)] p-3 sm:p-4">
                <span className="up-icon-tile mb-2"><Icon size={19} aria-hidden="true" /></span>
                <dt className="up-label text-[var(--up-graphite)]">{label}</dt>
                <dd className="mt-1 break-words font-display text-3xl leading-none">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 rounded-2xl bg-[var(--up-blue-soft)] p-4 sm:p-5">
            <h3 className="mb-2 flex items-center gap-2 font-display text-2xl"><Sparkles size={18} className="text-[var(--up-blue)]" aria-hidden="true" /> Profile assessment</h3>
            <p className="text-sm leading-relaxed text-[var(--up-graphite)]">
              {aiDossier?.executiveSummary || 'Complete your study profile to see your assessment here.'}
            </p>
          </div>
        </section>

        <div className="grid gap-5">
          <section className="up-panel p-5" aria-labelledby="profile-preferences">
            <h2 id="profile-preferences" className="up-section-title mb-4">Study preferences</h2>
            <p className="up-label mb-2 text-[var(--up-graphite)]">Preferred destinations</p>
            <div className="flex flex-wrap gap-2">
              {preferredCountries.map((country) => <span key={country} className="rounded-full bg-[var(--up-blue-soft)] px-3 py-1 text-xs">{country}</span>)}
              <Link to="/setup" className="rounded-full border px-3 py-1 text-xs text-[var(--up-blue)] hover:bg-[var(--up-blue-soft)]">Edit destinations</Link>
            </div>
            <p className="mt-4 border-t pt-3 text-sm text-[var(--up-graphite)]">Gap year <strong className="ml-1 text-[var(--up-ink)]">{userProfile.hasGapYear ? 'Yes' : 'No'}</strong></p>
          </section>

          <section className="up-panel p-5" aria-labelledby="profile-account">
            <h2 id="profile-account" className="up-section-title mb-4">Account</h2>
            <Link to="/settings" className="flex min-h-[44px] items-center gap-3 rounded-xl px-2 text-sm hover:bg-[var(--up-blue-soft)]">
              <Settings size={19} className="text-[var(--up-blue)]" aria-hidden="true" /> Settings <ChevronRight className="ml-auto" size={16} aria-hidden="true" />
            </Link>
            <button type="button" onClick={logout} className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-2 text-sm text-red-700 hover:bg-red-50">
              <LogOut size={19} aria-hidden="true" /> Sign out
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
