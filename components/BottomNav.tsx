'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, Zap, BarChart3, User, Search, Award } from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';

const publicNavItems = [
  { href: '/', label: 'Home', icon: Home },
];

const protectedNavItems = [
  { href: '/courses', label: 'Library', icon: BookOpen },
  { href: '/search', label: 'Search', icon: Search },
  { href: '/drill', label: 'Drill', icon: Zap },
  { href: '/profile', label: 'Profile', icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { user } = useProgress();
  const isAuthenticated = user?.isVerified === true;

  const navItems = isAuthenticated ? [...publicNavItems, ...protectedNavItems] : publicNavItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass border-t border-[rgba(139,148,158,0.1)] safe-bottom z-50">
      <div className="flex items-center justify-around py-2 px-4 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== '/' && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-all duration-150 ${
                isActive
                  ? 'text-[var(--color-accent)]'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              <Icon
                size={22}
                className={isActive ? 'drop-shadow-[0_0_8px_rgba(201,162,39,0.5)]' : ''}
              />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
