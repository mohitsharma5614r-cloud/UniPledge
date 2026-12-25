import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, MapPin, Plus, Search, Volume2, VolumeX } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import DeckArt from '@/flight/DeckArt';
import { places } from '@/flight/places';
import type { FlightSound } from '@/flight/sound';
import './landing.css';

const cities: Record<string, string> = {
  'United Arab Emirates': 'International degrees, a short flight from home.',
  Italy: 'Padua, Milan, Rome, Bologna, Turin, Florence and Catania.',
  Switzerland: 'Zurich and Lausanne.',
  France: 'Paris and Palaiseau.',
  Germany: 'Munich, Berlin, Aachen, Heidelberg and eight more cities.',
  Ireland: 'Dublin and Galway.',
  Canada: 'Vancouver, Toronto, Montreal, Calgary and more.',
  USA: 'Cambridge, New York, Stanford, Seattle and more.',
};

const deck = [
  { art: 'award', tone: 'blue', title: 'Find the scholarship', description: 'Filter awards by university and course, with eligibility and application steps for each one.', link: 'Browse scholarships', path: '/scholarships' },
  { art: 'statement', tone: 'ink', title: 'Write the statement', description: 'Turn your profile and goals into a roadmap, then draft a statement of purpose in your own voice.', link: 'Try the AI Consultant', path: '/ai-consultant' },
  { art: 'budget', tone: 'azure', title: 'Plan the money', description: 'Find ways to pay for tuition, housing and living costs before you commit.', link: 'Open the funding guide', path: '/funding' },
  { art: 'passport', tone: 'orange', title: 'Prepare the visa', description: 'Check requirements country by country and arrive at your appointment ready.', link: 'Go to the visa center', path: '/visa' },
  { art: 'chat', tone: 'peach', title: 'Ask someone there', description: 'Talk to a student mentor about what to expect before and after the move.', link: 'Meet the mentors', path: '/mentors' },
  { art: 'pass', tone: 'pale', title: 'Or go for a semester', description: 'Not ready for a full degree abroad? Find funded short-term exchange programs.', link: 'Explore exchanges', path: '/exchanges' },
] as const;

const questions = [
  { question: 'Can I explore without an account?', answer: 'Yes. You can browse universities, scholarships, exchange programs and visa guides without signing up. Create an account to use your dashboard, application tracker and AI tools.' },
  { question: 'What can the AI Consultant help me with?', answer: 'It can help you organize your academic goals and draft a statement of purpose. Review and personalize the draft before sending it to a university.' },
  { question: 'How do I find scholarships for a specific course?', answer: 'Open Scholarships and choose a country, university and course category. Each listing includes eligibility information and application steps. Check the provider’s official page for its latest requirements and dates.' },
];

const explore = (country: string) => `/explore?country=${encodeURIComponent(country)}`;

export default function Landing() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const startPath = user ? '/dashboard' : '/auth?mode=signup';
  const [leg, setLeg] = useState(0);
  const [reached, setReached] = useState(0);
  // Without WebGL, or with reduced motion, the page is a normal document with photos.
  const [still, setStill] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [ready, setReady] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const sound = useRef<FlightSound | null>(null);
  const flight = useRef<{ setName(name: string): void; destroy(): void } | null>(null);

  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hero = useRef<HTMLElement>(null);
  const globe = useRef<HTMLElement>(null);
  const route = useRef<HTMLElement>(null);
  const arrival = useRef<HTMLElement>(null);
  const labels = useRef<(HTMLAnchorElement | null)[]>([]);
  const cards = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (still) return;
    let cancelled = false;
    let stopScroll: (() => void) | undefined;

    import('@/flight/engine').then(({ createFlight }) => {
      if (cancelled) return;
      flight.current = createFlight({
        root: root.current!, canvas: canvas.current!, hero: hero.current!, globe: globe.current!, route: route.current!, arrival: arrival.current!,
        labels: labels.current.filter((label) => label !== null),
        onLeg: (index) => { setLeg(index); if (index >= 0) { setReached(index); sound.current?.setLeg(index); } },
        onSpeed: (speed) => sound.current?.setSpeed(speed),
        onReady: () => setReady(true),
      });
    }).catch(() => { if (!cancelled) setStill(true); });

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: true });
      stopScroll = () => lenis.destroy();
    }).catch(() => undefined);

    // Each planning card leans back as the next one lands on it.
    let pending = 0;
    const tilt = () => {
      pending = 0;
      const tops = cards.current.map((card) => card?.parentElement?.getBoundingClientRect().top ?? 0);
      cards.current.forEach((card, i) => {
        if (!card || i === cards.current.length - 1) return;
        const size = card.offsetHeight;
        const covered = Math.min(1, Math.max(0, 1 - (tops[i + 1] - tops[i]) / size));
        card.style.transform = covered ? `perspective(1400px) translateY(${-covered * 26}px) rotateX(${-covered * 9}deg) scale(${1 - covered * 0.07})` : '';
      });
    };
    const onScroll = () => { pending ||= requestAnimationFrame(tilt); };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelled = true;
      cancelAnimationFrame(pending);
      window.removeEventListener('scroll', onScroll);
      flight.current?.destroy();
      flight.current = null;
      stopScroll?.();
    };
  }, [still]);

  useEffect(() => {
    const hush = () => sound.current?.setOn(!document.hidden && soundOn);
    document.addEventListener('visibilitychange', hush);
    return () => document.removeEventListener('visibilitychange', hush);
  }, [soundOn]);
  useEffect(() => () => { sound.current?.dispose(); sound.current = null; }, []);

  async function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    if (next && !sound.current) {
      const module = await import('@/flight/sound');
      sound.current ??= new module.FlightSound();
    }
    sound.current?.setOn(next);
  }

  function searchUniversities(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const params = new URLSearchParams();
    const query = fields.get('q')?.toString().trim();
    const country = fields.get('country')?.toString();

    if (query) params.set('q', query);
    if (country) params.set('country', country);
    navigate({ pathname: '/explore', search: params.toString() });
  }

  return (
    <div className={`landing${still ? ' is-still' : ''}${ready ? ' is-ready' : ''}`} ref={root}>
      <div className="fl-sky" aria-hidden="true" />
      <canvas className="fl-canvas" ref={canvas} aria-hidden="true" />
      <div className="fl-veil" aria-hidden="true" />

      {!still && (
        <button type="button" className="fl-sound" aria-pressed={soundOn} onClick={() => void toggleSound()}>
          {soundOn ? <Volume2 size={19} aria-hidden="true" /> : <VolumeX size={19} aria-hidden="true" />} Sound
        </button>
      )}

      <section className="fl-hero" ref={hero} aria-labelledby="landing-title">
        <div className="fl-hero-title">
          <h1 id="landing-title"><span><i>The world is</i></span> <span><i>your campus</i></span></h1>
        </div>
        <div className="fl-hero-front">
          <p>Compare universities, find scholarships, and plan your move abroad.</p>
          <form className="fl-finder" role="search" aria-label="University finder" onSubmit={searchUniversities}>
            <div className="fl-field">
              <Search size={20} aria-hidden="true" />
              <div>
                <label htmlFor="landing-search">What do you want to study?</label>
                <input id="landing-search" name="q" type="search" autoComplete="off" placeholder="Course, university or city" />
              </div>
            </div>
            <div className="fl-field fl-field-country">
              <MapPin size={20} aria-hidden="true" />
              <div>
                <label htmlFor="landing-country">Destination</label>
                <select id="landing-country" name="country" defaultValue="">
                  <option value="">All countries</option>
                  {places.map(({ country }) => <option key={country}>{country}</option>)}
                </select>
              </div>
              <ChevronDown size={16} aria-hidden="true" />
            </div>
            <button type="submit" className="up-button fl-go">Search <ArrowRight size={18} aria-hidden="true" /></button>
          </form>
        </div>
      </section>

      <section className="fl-globe" ref={globe} aria-labelledby="globe-title">
        <div className="fl-stage">
          <div className="fl-globe-copy">
            <h2 id="globe-title">Eight countries, one shortlist</h2>
            <p>Programs, tuition, deadlines and funding, side by side. Pick a place on the globe, or keep scrolling and we’ll fly you past them.</p>
            <Link to="/explore" className="up-button fl-light">See every university <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          {!still && (
            <div className="fl-labels">
              {places.map(({ country, label, offset: [x, y] }, i) => (
                <Link key={country} to={explore(country)} ref={(node) => { labels.current[i] = node; }}>
                  <i style={{ width: Math.hypot(x, y), transform: `rotate(${Math.atan2(y, x)}rad)` }} />
                  <span style={{ left: x, top: y }}>{label}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="fl-route" ref={route} aria-label="Destinations">
        <div className="fl-stage">
          {places.map(({ country, label, campus, image }, i) => (
            <article key={country} className={`fl-leg${i % 2 ? ' is-right' : ''}`} data-on={still || leg === i || undefined}>
              {still && <img src={image} alt="" loading="lazy" decoding="async" />}
              <div>
                <h2><span>{label}</span></h2>
                <p>{cities[country]}</p>
                <Link to={explore(country)} className="up-button fl-dark" tabIndex={still || leg === i ? undefined : -1}>Explore {label} <ArrowUpRight size={18} aria-hidden="true" /></Link>
                <small>Pictured: {campus}</small>
              </div>
            </article>
          ))}
          <ol className="fl-ticks" aria-hidden="true">{places.map(({ country }, i) => <li key={country} data-on={i <= reached || undefined} />)}</ol>
        </div>
      </section>

      <div className="fl-ground">
        <section className="up-shell fl-deck" id="planning-tools" aria-labelledby="tools-title">
          <h2 id="tools-title">From someday to&nbsp;departure</h2>
          <div>
            {deck.map(({ art, tone, title, description, link, path }, i) => (
                <div className="fl-card-slot" key={path} style={{ top: `calc(var(--up-header-height) + ${16 + i * 10}px)` }}>
                  <article className={`fl-card fl-${tone}`} ref={(node) => { cards.current[i] = node; }}>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                      <Link to={path} className="up-button">{link} <ArrowUpRight size={18} aria-hidden="true" /></Link>
                    </div>
                    <DeckArt kind={art} />
                  </article>
                </div>
            ))}
          </div>
        </section>

        <section className="up-shell fl-faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Before you&nbsp;board</h2>
          <div>
            {questions.map(({ question, answer }) => (
              <details key={question} name="faq">
                <summary>{question}<Plus size={24} strokeWidth={1.75} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <section className="fl-arrival" ref={arrival} aria-labelledby="landing-cta-title">
        <div className="fl-stage">
          <div>
            <h2 id="landing-cta-title">Your letter is out there</h2>
            <p>Keep your applications and next steps in one place until it lands.</p>
            {!still && (
              <div className="fl-name">
                <label htmlFor="letter-name">Put your name on it</label>
                <input id="letter-name" type="text" autoComplete="given-name" maxLength={24} placeholder="Your first name" onChange={(event) => flight.current?.setName(event.target.value.trim())} />
              </div>
            )}
            <Link to={startPath} className="up-button fl-go">{user ? 'Open your dashboard' : 'Create your account'} <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <details className="fl-credits">
        <summary>Photo credits</summary>
        <ul>
          {places.map(({ country, credit }) => (
            <li key={country}>
              <a href={credit.source}>{credit.title}</a> by {credit.author}, licensed under <a href={credit.licenseUrl}>{credit.license}</a>.
            </li>
          ))}
        </ul>
        <p>Photos were resized and cropped for this layout.</p>
      </details>
    </div>
  );
}
