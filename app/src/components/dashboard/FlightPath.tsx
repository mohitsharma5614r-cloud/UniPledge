import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';

export interface Stop { title: string; detail: string; path: string; done: boolean }

const LINE = 'M125 62 C205 6 295 6 375 62 S545 118 625 62 S795 6 875 62';

/** The visitor's real progress, drawn as a route with a plane waiting at the next stop. */
export default function FlightPath({ stops }: { stops: Stop[] }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<SVGPathElement>(null);
  const flown = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const seen = useInView(root, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();
  const next = stops.findIndex(({ done }) => !done);
  const reached = next < 0 ? stops.length - 1 : next;
  const complete = stops.filter(({ done }) => done).length;

  useEffect(() => {
    const line = track.current!, total = line.getTotalLength();
    const end = reached / (stops.length - 1);
    const put = (value: number) => {
      const at = value * total;
      const here = line.getPointAtLength(at), before = line.getPointAtLength(Math.max(0, at - 2)), after = line.getPointAtLength(Math.min(total, at + 2));
      const angle = (Math.atan2(after.y - before.y, after.x - before.x) * 180) / Math.PI;
      flown.current!.style.strokeDashoffset = String(1 - value);
      plane.current!.setAttribute('transform', `translate(${here.x} ${here.y}) rotate(${angle})`);
    };
    if (reduced) { put(end); return; }
    if (!seen) { put(0); return; }
    // From the first stop there is nowhere to fly yet, so the plane stays put.
    const flight = animate(0, end, { duration: 0.5 + end * 2.2, delay: 0.25, ease: [0.45, 0, 0.15, 1], onUpdate: put });
    return () => flight.stop();
  }, [seen, reduced, reached, stops.length]);

  return (
    <section ref={root} className="up-panel fp" aria-labelledby="path-heading">
      <div className="fp-head">
        <h2 id="path-heading" className="up-section-title">Your route so far</h2>
        <p>{complete} of {stops.length} done</p>
      </div>
      <div className="fp-body">
        <svg viewBox="0 0 1000 124" className="fp-line" aria-hidden="true">
          <path ref={track} d={LINE} className="fp-track" />
          <path ref={flown} d={LINE} pathLength={1} className="fp-flown" />
          {stops.map(({ title, done }, i) => <circle key={title} cx={125 + i * 250} cy={62} r={7} className={done ? 'is-done' : ''} />)}
          <g ref={plane} className="fp-plane"><g><path d="M22 0 L-16 -13 L-9 0 Z" /><path d="M22 0 L-9 0 L-16 13 Z" /></g></g>
        </svg>
        <ol>
          {stops.map(({ title, detail, path, done }, i) => (
            <li key={title} className={done ? 'is-done' : i === next ? 'is-next' : ''}>
              <Link to={path}>
                <span className="fp-state">{done ? <><Check size={14} strokeWidth={3} aria-hidden="true" /> Done</> : i === next ? 'Next' : 'Later'}</span>
                <strong>{title}</strong>
                <small>{detail}</small>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
