import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

const linkColumns = [
  {
    title: 'Platform',
    links: [
      { label: 'Explore', path: '/explore' },
      { label: 'Scholarships', path: '/scholarships' },
      { label: 'Housing', path: '/housing' },
      { label: 'Visa Center', path: '/visa' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', path: '#' },
      { label: 'Guides', path: '#' },
      { label: 'Community', path: '/community' },
      { label: 'Mentors', path: '/mentors' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', path: '/about' },
      { label: 'Careers', path: '/careers' },
      { label: 'Pricing', path: '/pricing' },
      { label: 'Contact', path: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', path: '/privacy' },
      { label: 'Terms', path: '/terms' },
      { label: 'Cookies', path: '/cookies' },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--canvas-dark)' }} className="py-16 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <Link to="/" className="flex items-center gap-2 mb-2">
            <GraduationCap className="w-6 h-6 text-white" />
            <span className="font-display text-xl font-bold text-white">UniPledge</span>
          </Link>
          <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
            Your AI companion for studying abroad
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {linkColumns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm transition-colors hover:text-white"
                      style={{ color: 'var(--text-tertiary)' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/10 bg-white/5 w-fit">
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" className="w-4 h-4" />
              <span className="text-xs font-semibold text-white/80">Collaborated with Microsoft Startups</span>
            </div>
            <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              &copy; 2026 UniPledge. All rights reserved.
            </p>
          </div>
          <div className="flex gap-4">
            <a href="#" className="text-xs transition-colors hover:text-white" style={{ color: 'var(--text-tertiary)' }}>LinkedIn</a>
            <a href="#" className="text-xs transition-colors hover:text-white" style={{ color: 'var(--text-tertiary)' }}>YouTube</a>
            <a href="https://www.instagram.com/unipledge?igsh=c3A4eHRsdmJlanN0" target="_blank" rel="noopener noreferrer" className="text-xs transition-colors hover:text-white" style={{ color: 'var(--text-tertiary)' }}>Instagram</a>
            <a href="#" className="text-xs transition-colors hover:text-white" style={{ color: 'var(--text-tertiary)' }}>X</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
