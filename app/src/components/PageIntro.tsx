import type { ReactNode } from 'react';
import { Compass } from 'lucide-react';

interface PageIntroProps {
  label: string;
  title: string;
  description?: ReactNode;
  tone?: 'paper' | 'navy';
  children?: ReactNode;
}

export default function PageIntro({ label, title, description, tone = 'paper', children }: PageIntroProps) {
  return (
    <header className={`up-page-heading up-page-intro${tone === 'navy' ? ' up-page-intro-navy' : ''}`}>
      {tone === 'navy' && <Compass className="up-page-intro-compass" size={310} strokeWidth={0.45} aria-hidden="true" />}
      <div className="up-page-intro-copy">
        <p className="up-label">{label}</p>
        <h1 className="up-display">{title}</h1>
        {description && <p className="up-page-intro-description">{description}</p>}
      </div>
      {children && <div className="up-page-intro-actions">{children}</div>}
    </header>
  );
}
