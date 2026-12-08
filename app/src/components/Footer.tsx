import { ArrowUpRight } from 'lucide-react';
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
  return (
    <footer className="up-footer">
      <div className="up-shell">
        <div className="up-footer-main">
          <div className="up-footer-brand">
            <Brand />
            <p>Find your place in the world.</p>
            <a href="https://www.instagram.com/unipledge?igsh=c3A4eHRsdmJlanN0" target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={13} /></a>
          </div>
          {groups.map(({ label, links }) => (
            <nav aria-label={`Footer ${label}`} key={label}>
              <h2 className="up-label">{label}</h2>
              <ul>
                {links.map(([name, path]) => <li key={path}><Link to={path}>{name}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div className="up-footer-bottom">
          <span>© {new Date().getFullYear()} UniPledge</span>
          <div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/cookies">Cookies</Link></div>
        </div>
      </div>
    </footer>
  );
}
