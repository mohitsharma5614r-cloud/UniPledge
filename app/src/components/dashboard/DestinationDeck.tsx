import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { origin, places } from '@/flight/places';

/** Where each featured campus keeps its clock. */
const clocks: Record<string, { city: string; zone: string }> = {
  'United Arab Emirates': { city: 'Dubai', zone: 'Asia/Dubai' },
  Italy: { city: 'Padua', zone: 'Europe/Rome' },
  Switzerland: { city: 'Lausanne', zone: 'Europe/Zurich' },
  France: { city: 'Paris', zone: 'Europe/Paris' },
  Germany: { city: 'Heidelberg', zone: 'Europe/Berlin' },
  Ireland: { city: 'Dublin', zone: 'Europe/Dublin' },
  Canada: { city: 'Vancouver', zone: 'America/Vancouver' },
  USA: { city: 'Boston', zone: 'America/New_York' },
};

const radians = (degrees: number) => (degrees * Math.PI) / 180;
function kilometres(lat: number, lon: number) {
  const a = Math.sin(radians(lat - origin.lat) / 2) ** 2
    + Math.cos(radians(lat)) * Math.cos(radians(origin.lat)) * Math.sin(radians(lon - origin.lon) / 2) ** 2;
  return Math.round((2 * 6371 * Math.asin(Math.sqrt(a))) / 10) * 10;
}

function clock(zone: string, now: Date) {
  const wall = (timeZone: string) => new Date(now.toLocaleString('en-US', { timeZone })).getTime();
  const hours = Math.round((wall(zone) - wall('Asia/Kolkata')) / 900_000) / 4;
  return {
    time: now.toLocaleTimeString('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit' }),
    gap: `${Math.abs(hours)} h ${hours < 0 ? 'behind' : 'ahead of'} India`,
  };
}

export default function DestinationDeck({ preferred, children }: { preferred: string[]; children: ReactNode }) {
  const [index, setIndex] = useState(() => {
    const wanted = preferred.map((name) => places.findIndex(({ country, label }) => country === name || label === name)).find((i) => i >= 0);
    return wanted ?? places.findIndex(({ country }) => country === 'Italy');
  });
  const [still, setStill] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [ready, setReady] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const home = useRef<HTMLSpanElement>(null);
  const destination = useRef<HTMLSpanElement>(null);
  const deck = useRef<{ select(index: number): void; destroy(): void } | null>(null);
  const chosen = useRef(index);

  useEffect(() => {
    if (still) return;
    let cancelled = false;
    import('@/flight/deck').then(({ createDeck }) => {
      if (cancelled) return;
      deck.current = createDeck({
        canvas: canvas.current!, slot: slot.current!, home: home.current!, destination: destination.current!, onReady: () => setReady(true),
      }, chosen.current);
    }).catch(() => { if (!cancelled) setStill(true); });
    return () => { cancelled = true; deck.current?.destroy(); deck.current = null; };
  }, [still]);

  useEffect(() => {
    let active = true;
    void import('@/data/universities').then(({ universities }) => {
      if (!active) return;
      const next: Record<string, number> = {};
      universities.forEach(({ country }) => { next[country] = (next[country] ?? 0) + 1; });
      setCounts(next);
    }).catch(() => undefined);
    const timer = window.setInterval(() => setNow(new Date()), 15_000);
    return () => { active = false; window.clearInterval(timer); };
  }, []);

  function choose(next: number) {
    chosen.current = next;
    setIndex(next);
    deck.current?.select(next);
  }

  const place = places[index];
  const { city, zone } = clocks[place.country];
  const { time, gap } = clock(zone, now);
  const count = counts?.[place.country];

  return (
    <header className={`dk${ready ? ' is-ready' : ''}${still ? ' is-still' : ''}`}>
      <canvas ref={canvas} className="dk-canvas" aria-hidden="true" />
      <span ref={home} className="dk-pin dk-pin-home" aria-hidden="true"><i>New Delhi</i></span>
      <span ref={destination} className="dk-pin" aria-hidden="true"><i>{city}</i></span>

      <div className="up-shell dk-layout">
        <div className="dk-copy">
          {children}
          <div className="dk-picker" role="group" aria-label="Show a destination on the globe">
            {places.map(({ country, label }, i) => (
              <button key={country} type="button" aria-pressed={i === index} onClick={() => choose(i)}>
                {i === index && <motion.span layoutId="dk-choice" className="dk-choice" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div ref={slot} className="dk-slot" aria-hidden="true" />

        <div className="dk-side">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={place.country}
              className="dk-card"
              initial={{ opacity: 0, rotateY: -70, x: 30 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: 60, x: -20, transition: { duration: 0.2, ease: 'easeIn' } }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <figure>
                <img src={place.image} alt={place.campus} width={480} height={320} />
                <figcaption>Photo: <a href={place.credit.source} target="_blank" rel="noopener noreferrer">{place.credit.author}</a>, <a href={place.credit.licenseUrl} target="_blank" rel="noopener noreferrer">{place.credit.license}</a></figcaption>
              </figure>
              <h2>{place.label}</h2>
              <p>{place.campus}</p>
              <dl>
                <div><dt>Time in {city}</dt><dd>{time}<small>{gap}</small></dd></div>
                <div><dt>From New Delhi</dt><dd>{kilometres(place.lat, place.lon).toLocaleString('en-IN')} km</dd></div>
              </dl>
              <Link to={`/explore?country=${encodeURIComponent(place.country)}`} className="up-button up-button-blue">
                {count ? `See ${count} universities` : 'See universities'} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
