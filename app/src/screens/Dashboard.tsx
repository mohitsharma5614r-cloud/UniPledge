import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CircleUserRound, CreditCard, FileText, Globe2, GraduationCap, House, Plane, Sparkles, Wallet } from 'lucide-react';
import { collection, getDocs, limit, orderBy, query, where } from 'firebase/firestore';
import { useAppStore } from '@/store/useAppStore';
import { useUnlock } from '@/context/UnlockContext';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import DestinationDeck from '@/components/dashboard/DestinationDeck';
import FlightPath, { type Stop } from '@/components/dashboard/FlightPath';
import { CountUp, Reveal, Tilt } from '@/components/dashboard/motion';
import './dashboard.css';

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
    { icon: FileText, label: 'Applications', value: applications.length, detail: 'Open your application tracker', path: '/tracker' },
    { icon: Plane, label: 'Visa planning', value: aiDossier ? 'Assessment ready' : 'Get prepared', detail: aiDossier?.visaProbability || 'Browse student visa guides', path: '/visa' },
    { icon: Wallet, label: 'Scholarships', value: fundingMatch || 'Find funding', detail: fundingMatch ? 'Top match from your plan' : 'Browse available scholarships', path: '/scholarships' },
    { icon: House, label: 'Saved housing', value: savedHousing, detail: 'Browse student accommodation', path: '/housing' },
  ];

  const offers = applications.filter(({ stage }) => stage === 'accepted' || stage === 'enrolled').length;
  const stops: Stop[] = [
    { title: 'Study plan', detail: aiDossier ? 'Your plan is ready' : 'Add your goals and marks', path: '/setup', done: Boolean(aiDossier) },
    { title: 'Applications', detail: applications.length ? `${applications.length} on your board` : 'Choose where to apply', path: applications.length ? '/tracker' : '/explore', done: applications.length > 0 },
    { title: 'Offer', detail: offers ? `${offers} accepted` : 'Move a card to Accepted', path: '/tracker', done: offers > 0 },
    { title: 'Housing', detail: savedHousing ? `${savedHousing} saved` : 'Save a place to stay', path: '/housing', done: savedHousing > 0 },
  ];
  const hour = new Date().getHours();
  const greeting = hour < 5 ? 'Good evening' : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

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
    <div className="dash">
      <DestinationDeck preferred={userProfile.countryPreference}>
        <h1 className="up-display dk-hello" aria-label={`${greeting}, ${displayName}.`}>
          <span aria-hidden="true"><i>{greeting},</i></span>
          <span aria-hidden="true"><i>{displayName}.</i></span>
        </h1>
        <p className="dk-lead">Pick a country to see the way there. You can drag the globe too.</p>
        <div className="dk-actions">
          <Link to={aiDossier ? '/ai-consultant' : '/setup'} className="up-button up-light">
            {aiDossier ? 'Draft a statement of purpose' : 'Set up your profile'} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/profile" className="up-button dk-ghost"><CircleUserRound size={18} aria-hidden="true" /> Profile</Link>
          {!isUnlocked && <Link to="/pricing" className="up-button dk-ghost"><Sparkles size={16} aria-hidden="true" /> View plans</Link>}
        </div>
      </DestinationDeck>

      <div className="up-shell dash-body">
        <Reveal><FlightPath stops={stops} /></Reveal>

        <div className="dash-main">
          <Reveal className="dash-plan-cell">
            <section aria-labelledby="plan-heading" className="dash-plan">
              <p className="up-label">Your study plan</p>
              <h2 id="plan-heading">
                {aiDossier ? (userProfile.countryPreference.length ? userProfile.countryPreference.join(', ') : 'Your roadmap is ready.') : 'Find your next step.'}
              </h2>
              <p>
                {aiDossier ? aiDossier.executiveSummary : 'Add your goals and academic background to build a roadmap for your applications, funding and visa preparation.'}
              </p>
              <Link to="/setup" className="up-button up-button-dark">{aiDossier ? 'Update profile' : 'Build my roadmap'} <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </section>
          </Reveal>

          <section aria-label="Planning overview" className="dash-status">
            {statusCards.map(({ icon: Icon, label, value, detail, path }, i) => (
              <Reveal key={path} delay={i * 0.07}>
                <Tilt>
                  <Link to={path} className="up-panel dash-card">
                    <span className="dash-card-top">
                      <span className="up-icon-tile"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></span>
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </span>
                    <span className="up-label">{label}</span>
                    <strong className={typeof value === 'number' ? 'is-number' : ''}>{typeof value === 'number' ? <CountUp value={value} /> : value}</strong>
                    <small>{detail}</small>
                  </Link>
                </Tilt>
              </Reveal>
            ))}
          </section>
        </div>

        <section aria-labelledby="tools-heading">
          <Reveal><h2 id="tools-heading" className="up-section-title dash-heading">Planning tools</h2></Reveal>
          <ul className="dash-tools">
            {quickLinks.map(({ icon: Icon, label, path, description }, i) => (
              <li key={path}>
                <Reveal delay={i * 0.07}>
                  <Link to={path}>
                    <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                    <span><strong>{label}</strong><small>{description}</small></span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        <div className="dash-foot">
          <Reveal>
            <section className="up-panel dash-list">
              <h2 className="up-section-title">Recent activity</h2>
              {recent && recent.entries.length > 0 ? (
                <ul>
                  {recent.entries.map(({ id, title, date }) => (
                    <li key={id}><FileText size={18} aria-hidden="true" /><span>{title}<small>{date}</small></span></li>
                  ))}
                </ul>
              ) : (
                <p aria-live="polite">
                  {recent?.failed ? 'Recent activity is currently unavailable.' : recent ? 'Your generated study plans will appear here.' : 'Loading recent activity…'}
                </p>
              )}
            </section>
          </Reveal>
          <Reveal delay={0.08}>
            <section className="up-panel dash-list">
              <h2 className="up-section-title">Travel and arrival</h2>
              <ul>
                <li><a href="https://www.makemytrip.com/flights/" target="_blank" rel="noopener noreferrer"><Plane size={18} aria-hidden="true" /> Find flights <ArrowUpRight size={16} aria-hidden="true" /></a></li>
                <li><Link to="/housing"><House size={18} aria-hidden="true" /> Find accommodation <ArrowUpRight size={16} aria-hidden="true" /></Link></li>
                <li><Link to="/funding"><CreditCard size={18} aria-hidden="true" /> Plan living costs <ArrowUpRight size={16} aria-hidden="true" /></Link></li>
              </ul>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
