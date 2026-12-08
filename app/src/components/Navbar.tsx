import { useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Brand from './Brand';

const navLinks = [
  { label: 'Universities', path: '/explore' },
  { label: 'Scholarships', path: '/scholarships' },
  { label: 'Exchanges', path: '/exchanges' },
  { label: 'AI Consultant', path: '/ai-consultant' },
  { label: 'Community', path: '/community' },
];

export default function Navbar() {
  const [openAt, setOpenAt] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { key } = useLocation();
  const { user, logout } = useAuth();
  const isOpen = openAt === key;

  function renderLinks() {
    return navLinks.map(({ label, path }) => <NavLink key={path} to={path} onClick={() => setOpenAt(null)}>{label}</NavLink>);
  }

  return (
    <header
      className="up-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          setOpenAt(null);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="up-shell up-header-inner">
        <Brand />
        <nav className="up-nav-links" aria-label="Main navigation">{renderLinks()}</nav>
        <div className="up-nav-actions">
          {user ? (
            <>
              <button type="button" className="up-nav-login" onClick={logout}><LogOut size={15} /> Sign out</button>
              <Link to="/dashboard" className="up-button up-button-dark">Dashboard <ArrowUpRight size={15} /></Link>
            </>
          ) : (
            <>
              <Link to="/auth" className="up-nav-login">Log in</Link>
              <Link to="/auth?mode=signup" className="up-button up-button-blue">Get started <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </>
          )}
        </div>
        <button
          ref={menuButton}
          type="button"
          className="up-circle up-menu-button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setOpenAt(isOpen ? null : key)}
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <nav id="mobile-menu" className="up-mobile-menu" aria-label="Mobile main navigation" hidden={!isOpen}>
        <div className="up-shell">
          {renderLinks()}
          <div className="up-mobile-actions">
            {user ? (
              <>
                <Link to="/dashboard" className="up-button up-button-dark" onClick={() => setOpenAt(null)}>Dashboard <ArrowUpRight size={15} /></Link>
                <button type="button" className="up-button up-button-outline" onClick={() => { setOpenAt(null); void logout(); }}>Sign out</button>
              </>
            ) : (
              <>
                <Link to="/auth" className="up-button up-button-outline" onClick={() => setOpenAt(null)}>Log in</Link>
                <Link to="/auth?mode=signup" className="up-button up-button-blue" onClick={() => setOpenAt(null)}>Get started <ArrowUpRight size={15} /></Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
