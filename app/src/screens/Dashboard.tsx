import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CircleUserRound, Compass, CreditCard, FileText, Globe2, GraduationCap, House, Plane, Sparkles, Wallet } from 'lucide-react';
import { collection, getDocs, limit, orderBy, query, where } from 'firebase/firestore';
import { useAppStore } from '@/store/useAppStore';
import { useUnlock } from '@/context/UnlockContext';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';

const quickLinks = [
  { icon: Sparkles, label: 'AI Consultant', path: '/ai-consultant', description: 'Plan your application and draft an SOP' },
  { icon: GraduationCap, label: 'University explorer', path: '/explore', description: 'Compare programs and tuition' },
  { icon: Globe2, label: 'Exchange programs', path: '/exchanges', description: 'Find short-term study opportunities' },
  { icon: Wallet, label: 'Scholarships', path: '/scholarships', description: 'Review grants and requirements' },
];

type ActivityFeed = {
  uid: string;
  entries: { id: string; title: string; date: string }[];
  failed: boolean;
};

export default function Dashboard() {
  const { userProfile, aiDossier, applications, bookmarks } = useAppStore();
  const { isUnlocked } = useUnlock();
  const { user } = useAuth();
  const uid = user?.uid;
  const [activity, setActivity] = useState<ActivityFeed | null>(null);
  const recent = activity?.uid === uid ? activity : null;
  const displayName = user?.displayName || user?.email?.split('@')[0] || userProfile.name;
  const fundingMatch = aiDossier?.topScholarships[0]?.name;
  const savedHousing = bookmarks.filter(({ type }) => type === 'housing').length;

  const statusCards = [
    { icon: FileText, label: 'Applications', value: String(applications.length), detail: 'Open your application tracker', path: '/tracker' },
    { icon: Plane, label: 'Visa planning', value: aiDossier ? 'Assessment ready' : 'Get prepared', detail: aiDossier?.visaProbability || 'Browse student visa guides', path: '/visa' },
    { icon: Wallet, label: 'Scholarships', value: fundingMatch || 'Find funding', detail: fundingMatch ? 'Top match from your plan' : 'Browse available scholarships', path: '/scholarships' },
    { icon: House, label: 'Saved housing', value: String(savedHousing), detail: 'Browse student accommodation', path: '/housing' },
  ];

  useEffect(() => {
    if (!uid) return;
    let active = true;
    const recentDossiers = query(collection(db, 'dossiers'), where('uid', '==', uid), orderBy('createdAt', 'desc'), limit(5));

    void getDocs(recentDossiers).then((snapshot) => {
      if (!active) return;
      const entries = snapshot.docs.map((document) => {
        const { uniName, createdAt } = document.data();
        return {
          id: document.id,
          title: uniName ? `Study plan for ${uniName}` : 'Study plan generated',
          date: createdAt?.toDate().toLocaleDateString() || 'Recently',
        };
      });
      setActivity({ uid, entries, failed: false });
    }).catch(() => {
      if (active) setActivity({ uid, entries: [], failed: true });
    });

    return () => { active = false; };
  }, [uid]);

  return (
    <div className="up-shell up-interior">
      <header className="up-page-heading flex flex-wrap items-end justify-between gap-5">
        <div className="min-w-0">
          <p className="up-label">Your study abroad workspace</p>
          <h1 className="up-display break-words">Welcome, {displayName}.</h1>
          <p className="mt-4 text-sm text-[var(--up-graphite)]">Track your applications and see what’s next.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {!isUnlocked && <Link to="/pricing" className="up-button up-button-outline"><Sparkles size={16} aria-hidden="true" /> View plans</Link>}
          <Link to="/profile" className="up-button up-button-outline">
            <CircleUserRound size={18} aria-hidden="true" />
            Profile
          </Link>
        </div>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.66fr)_minmax(0,1fr)]">
        <div className="grid gap-5">
          <section aria-labelledby="plan-heading" className="relative isolate overflow-hidden rounded-[24px] bg-[#193979] p-6 text-white sm:p-9">
            <Compass size={238} strokeWidth={0.45} className="pointer-events-none absolute -right-14 -top-14 -z-10 rotate-12 text-[#a0b5eb]/50" aria-hidden="true" />
            <p className="up-label mb-4 text-[#d3e2ff]"><Compass size={16} aria-hidden="true" /> Your study plan</p>
            <h2 id="plan-heading" className="font-display text-[clamp(35px,5vw,57px)] leading-none">
              {aiDossier ? (userProfile.countryPreference.length ? userProfile.countryPreference.join(', ') : 'Your roadmap is ready.') : 'Find your next step.'}
            </h2>
            <p className="mb-6 mt-4 max-w-[57ch] text-sm leading-relaxed text-[#e2eaff]">
              {aiDossier ? aiDossier.executiveSummary : 'Add your goals and academic background to build a roadmap for your applications, funding and visa preparation.'}
            </p>
            <div className="flex flex-wrap gap-2">
              <Link to={aiDossier ? '/ai-consultant' : '/setup'} className="up-button bg-white text-[#173575] hover:bg-[#dfe8ff]">
                {aiDossier ? 'Draft a statement of purpose' : 'Set up your profile'} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              {aiDossier && <Link to="/setup" className="up-button border-white/60 text-white hover:bg-white/10">Update profile</Link>}
            </div>
          </section>

          <section aria-label="Planning overview" className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4">
            {statusCards.map(({ icon: Icon, label, value, detail, path }) => (
              <Link key={path} to={path} className="up-panel group flex min-w-0 flex-col gap-3 p-5 transition-colors hover:border-[var(--up-blue)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="up-icon-tile"><Icon size={20} strokeWidth={1.6} aria-hidden="true" /></span>
                  <ArrowUpRight className="text-[var(--up-blue)]" size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="up-label text-[var(--up-graphite)]">{label}</p>
                  <h3 className="mt-1 break-words font-display text-4xl leading-none">{value}</h3>
                </div>
                <p className="mt-auto text-xs leading-relaxed text-[var(--up-graphite)]">{detail}</p>
              </Link>
            ))}
          </section>
        </div>

        <div className="grid gap-5">
          <section className="up-panel p-5 sm:p-6">
            <h2 className="mb-2 font-display text-4xl leading-none">Planning tools</h2>
            <ul>
              {quickLinks.map(({ icon: Icon, label, path, description }) => (
                <li key={path} className="border-b border-[var(--up-rule)] last:border-b-0">
                  <Link to={path} className="flex min-h-[65px] items-center gap-3 py-2 hover:text-[var(--up-blue)]">
                    <Icon size={20} className="shrink-0 text-[var(--up-blue)]" aria-hidden="true" />
                    <span className="min-w-0 flex-1 text-sm font-medium">{label}<small className="mt-1 block text-xs font-normal text-[var(--up-graphite)]">{description}</small></span>
                    <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="up-panel p-5 sm:p-6">
            <h2 className="mb-3 font-display text-4xl leading-none">Recent activity</h2>
            {recent && recent.entries.length > 0 ? (
              <ul>
                {recent.entries.map(({ id, title, date }) => (
                  <li key={id} className="flex gap-3 border-b border-[var(--up-rule)] py-3 last:border-b-0">
                    <FileText size={17} className="shrink-0 text-[var(--up-blue)]" aria-hidden="true" />
                    <span className="text-sm">{title}<small className="mt-1 block font-mono text-[11px] text-[var(--up-graphite)]">{date}</small></span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm leading-relaxed text-[var(--up-graphite)]" aria-live="polite">
                {recent?.failed ? 'Recent activity is currently unavailable.' : recent ? 'Your generated study plans will appear here.' : 'Loading recent activity…'}
              </p>
            )}
          </section>

          <section className="up-panel p-5 sm:p-6">
            <h2 className="mb-3 font-display text-4xl leading-none">Travel and arrival</h2>
            <ul className="grid gap-1">
              <li><a href="https://www.makemytrip.com/flights/" target="_blank" rel="noopener noreferrer" className="up-text-link"><Plane size={17} aria-hidden="true" /> Find flights <ArrowUpRight size={14} aria-hidden="true" /></a></li>
              <li><Link to="/housing" className="up-text-link"><House size={17} aria-hidden="true" /> Find accommodation</Link></li>
              <li><Link to="/funding" className="up-text-link"><CreditCard size={17} aria-hidden="true" /> Plan living costs</Link></li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
