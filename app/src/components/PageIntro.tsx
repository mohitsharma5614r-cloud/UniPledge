import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { PropName } from '@/flight/props';

interface PageIntroProps {
  label: string;
  title: string;
  description?: ReactNode;
  tone?: 'paper' | 'navy';
  /** The 3D paper object beside the title. */
  scene: PropName;
  /** 0 to 1. What it changes depends on the object, e.g. stamps in the passport. */
  level?: number;
  /** Bump to make the object react. */
  pulse?: number;
  media?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export default function PageIntro({ label, title, description, tone = 'paper', scene, level = 0, pulse = 0, media, className = '', children }: PageIntroProps) {
  const [still, setStill] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [ready, setReady] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const prop = useRef<{ setLevel(value: number): void; pulse(): void; destroy(): void } | null>(null);
  const first = useRef(level);

  useEffect(() => {
    if (still) return;
    let cancelled = false;
    import('@/flight/props').then(({ createProp }) => {
      if (cancelled) return;
      prop.current = createProp(canvas.current!, slot.current!, scene, tone === 'navy', () => setReady(true));
      prop.current.setLevel(first.current);
    }).catch(() => { if (!cancelled) setStill(true); });
    return () => { cancelled = true; prop.current?.destroy(); prop.current = null; };
  }, [still, scene, tone]);

  useEffect(() => { first.current = level; prop.current?.setLevel(level); }, [level]);
  useEffect(() => { if (pulse) prop.current?.pulse(); }, [pulse]);

  return (
    <header className={`up-intro up-intro-${tone}${ready ? ' is-ready' : ''}${still ? ' is-still' : ''} ${className}`}>
      <div className="up-intro-copy">
        {media}
        <div className="min-w-0">
          <p className="up-label">{label}</p>
          <h1 className="up-display">
            {title.split(' ').flatMap((word, i) => [i ? ' ' : '', <span key={i}><i style={{ animationDelay: `${i * 55}ms` }}>{word}</i></span>])}
          </h1>
          {description && <div className="up-intro-description">{description}</div>}
          {children && <div className="up-intro-actions">{children}</div>}
        </div>
      </div>
      <div ref={slot} className="up-intro-slot" aria-hidden="true" />
      <canvas ref={canvas} className="up-intro-canvas" aria-hidden="true" />
    </header>
  );
}
