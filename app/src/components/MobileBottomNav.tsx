import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Users, BrainCircuit, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const authTabs = [
  { icon: Home, label: 'Dossier', path: '/dashboard' },
  { icon: Search, label: 'Index', path: '/explore' },
  { icon: BrainCircuit, label: 'Architect', path: '/ai-consultant' },
  { icon: Users, label: 'Syndicate', path: '/community' },
  { icon: User, label: 'Profile', path: '/profile' },
];

const publicTabs = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Search, label: 'Index', path: '/explore' },
  { icon: Users, label: 'Syndicate', path: '/community' },
  { icon: User, label: 'Login', path: '/auth' },
];

export default function MobileBottomNav() {
  const location = useLocation();
  const { user } = useAuth();
  
  const tabs = user ? authTabs : publicTabs;

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 h-16 flex items-center justify-around px-2 bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800">
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path;
        const Icon = tab.icon;
        return (
          <Link
            key={tab.path}
            to={tab.path}
            className={`flex flex-col items-center justify-center gap-1.5 w-16 h-14 transition-colors ${isActive ? 'text-amber-600' : 'text-zinc-500 hover:text-slate-900 dark:hover:text-white'}`}
          >
            <Icon className="w-5 h-5" strokeWidth={isActive ? 2 : 1.5} />
            <span className="text-[8px] font-bold uppercase tracking-widest text-center">
              {tab.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
