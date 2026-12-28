import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import Brand from './Brand';

const groups = [
  {
    label: 'Explore',
    links: [
      ['Universities', '/explore'],
      ['Scholarships', '/scholarships'],
      ['Exchange programs', '/exchanges'],
      ['Visa center', '/visa'],
    ],
  },
  {
    label: 'Resources',
    links: [
      ['Funding guide', '/funding'],
      ['Housing', '/housing'],
      ['Community', '/community'],
      ['Student mentors', '/mentors'],
    ],
  },
  {
    label: 'UniPledge',
    links: [
      ['About', '/about'],
      ['Pricing', '/pricing'],
      ['Careers', '/careers'],
      ['Contact', '/contact'],
    ],
  },
];

export default function Footer() {
  const footer = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  // Without WebGL, or with reduced motion, the CSS horizon underneath stays.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let gone = false;
    let horizon: { destroy(): void } | undefined;
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      import('@/flight/horizon').then(({ createHorizon }) => {
        if (!gone) horizon = createHorizon(canvas.current!, slot.current!, () => setReady(true));
      }).catch(() => undefined);
    }, { rootMargin: '500px' });
    near.observe(footer.current!);
    return () => { gone = true; near.disconnect(); horizon?.destroy(); };
  }, []);

  return (
    <footer ref={footer} className={`up-footer${ready ? ' is-ready' : ''}`}>
      <div className="up-footer-earth" aria-hidden="true" />
      <canvas ref={canvas} className="up-footer-canvas" aria-hidden="true" />
      <div className="up-shell">
        <div className="up-footer-main">
          <div className="up-footer-brand">
            <Brand />
            <p>Find your place in the world.</p>
            <div>
              <Link to="/explore" className="up-button up-light">Explore universities <ArrowUpRight size={15} aria-hidden="true" /></Link>
              <a className="up-footer-social" href="https://www.instagram.com/unipledge?igsh=c3A4eHRsdmJlanN0" target="_blank" rel="noopener noreferrer"><Instagram size={16} aria-hidden="true" /> Instagram</a>
            </div>
          </div>
          {groups.map(({ label, links }) => (
            <nav aria-label={`Footer ${label}`} key={label}>
              <h2 className="up-label">{label}</h2>
              <ul>
                {links.map(([name, path]) => <li key={path}><Link to={path}>{name} <ArrowUpRight size={14} aria-hidden="true" /></Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div ref={slot} className="up-footer-horizon" aria-hidden="true" />
        <div className="up-footer-bottom">
          <span>© {new Date().getFullYear()} UniPledge</span>
          <div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/cookies">Cookies</Link></div>
        </div>
      </div>
    </footer>
  );
}
