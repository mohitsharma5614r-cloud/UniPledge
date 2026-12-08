import { NavLink } from 'react-router-dom';
import { Home, Search, Users, BrainCircuit, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const authTabs = [
  { icon: Home, label: 'Dashboard', path: '/dashboard' },
  { icon: Search, label: 'Explore', path: '/explore' },
  { icon: BrainCircuit, label: 'AI tools', path: '/ai-consultant' },
  { icon: Users, label: 'Community', path: '/community' },
  { icon: User, label: 'Profile', path: '/profile' },
];

const publicTabs = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Search, label: 'Explore', path: '/explore' },
  { icon: Users, label: 'Community', path: '/community' },
  { icon: User, label: 'Log in', path: '/auth' },
];

export default function MobileBottomNav() {
  const { user } = useAuth();

  return (
    <nav className="up-bottom-nav" aria-label="Quick navigation">
      {(user ? authTabs : publicTabs).map(({ icon: Icon, label, path }) => (
        <NavLink key={path} to={path} end>
          <span className="up-bottom-nav-icon" aria-hidden="true"><Icon size={19} strokeWidth={1.75} /></span>
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
