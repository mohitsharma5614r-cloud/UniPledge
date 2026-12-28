import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/** Site-wide touches: light that follows the cursor over cards, and a plane that crosses as pages change. */
export default function Ambience() {
  const { pathname } = useLocation();
  const plane = useRef<HTMLDivElement>(null);
  const previous = useRef(pathname);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element).closest?.<HTMLElement>('.up-panel');
      if (!card) return;
      const box = card.getBoundingClientRect();
      const x = event.clientX - box.left, y = event.clientY - box.top;
      const lean = 7 * Math.min(1, 320 / Math.max(box.width, box.height)); // Big cards barely tilt.
      card.style.setProperty('--lx', `${x}px`);
      card.style.setProperty('--ly', `${y}px`);
      card.style.setProperty('--ry', `${((x / box.width - 0.5) * lean).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${((0.5 - y / box.height) * lean).toFixed(2)}deg`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const width = window.innerWidth;
    const flight = plane.current?.animate([
      { transform: 'translate(-160px, 30px) rotate(-7deg)', opacity: 1 },
      { transform: `translate(${width * 0.5}px, 0px) rotate(1deg)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${width + 40}px, -34px) rotate(-9deg)`, opacity: 1 },
    ], { duration: 1050, easing: 'cubic-bezier(0.4, 0.1, 0.5, 1)' });
    return () => flight?.cancel();
  }, [pathname]);

  return (
    <div ref={plane} className="up-flyby" aria-hidden="true">
      <svg viewBox="0 0 170 40" width="170" height="40">
        <defs><linearGradient id="up-flyby-trail"><stop stopColor="#ff6a2b" stopOpacity="0" /><stop offset="1" stopColor="#ff6a2b" /></linearGradient></defs>
        <rect y="19" width="126" height="2.5" rx="1" fill="url(#up-flyby-trail)" />
        <path d="M168 20 L120 4 L130 20 Z" fill="#1550f0" /><path d="M168 20 L130 20 L120 36 Z" fill="#0b3cc4" />
      </svg>
    </div>
  );
}
