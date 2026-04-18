'use client';

import { Shield, Settings, Scale, Trophy, Users, Crown, Gift, Swords, BookOpen, Upload, Bot, Users2, Search, Menu, X, Bell } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [showMore, setShowMore] = useState(false);

  // Primary nav items (always visible)
  const primaryItems = [
    { href: '/courses', icon: BookOpen, label: 'Courses' },
    { href: '/drill', icon: Swords, label: 'Drill' },
    { href: '/legal-advisor', icon: Scale, label: 'Legal' },
    { href: '/study-buddy', icon: Bot, label: 'AI Buddy' },
  ];

  // Secondary nav items (in more menu)
  const secondaryItems = [
    { href: '/unit-dashboard', icon: Users, label: 'Unit Dashboard' },
    { href: '/hall-of-fame', icon: Crown, label: 'Hall of Fame' },
    { href: '/achievements', icon: Trophy, label: 'Achievements' },
    { href: '/loot-box', icon: Gift, label: 'Loot Boxes' },
    { href: '/buddy-challenge', icon: Swords, label: 'Challenges' },
    { href: '/materials-upload', icon: Upload, label: 'Upload' },
    { href: '/community', icon: Users2, label: 'Community' },
    { href: '/notifications', icon: Bell, label: 'Notifications' },
  ];

  return (
    <header className="sticky top-0 z-40 glass border-b border-[rgba(139,148,158,0.1)]">
      {/* Row 1: Logo & Quick Actions */}
      <div className="flex items-center justify-between px-4 py-2">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-[var(--color-primary)] flex items-center justify-center">
            <Shield size={18} className="text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-[var(--color-text-primary)] text-sm leading-tight">
              ZDF Academy
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-1">
          <Link
            href="/search"
            className="p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-surface)] transition-colors"
          >
            <Search size={20} />
          </Link>
          <Link
            href="/profile"
            className="p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] transition-colors"
          >
            <Settings size={20} />
          </Link>
          <button
            onClick={() => setShowMore(!showMore)}
            className="p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-surface)] transition-colors lg:hidden"
          >
            {showMore ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Row 2: Primary Navigation */}
      <div className="flex items-center gap-1 px-2 py-1 overflow-x-auto scrollbar-hide">
        {primaryItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-colors"
          >
            <item.icon size={14} />
            {item.label}
          </Link>
        ))}
        <button
          onClick={() => setShowMore(!showMore)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-colors lg:hidden"
        >
          <Menu size={14} />
          More
        </button>
      </div>

      {/* More Menu (Mobile) */}
      {showMore && (
        <div className="lg:hidden border-t border-[rgba(139,148,158,0.1)] px-2 py-2 bg-[var(--color-surface)]">
          <div className="grid grid-cols-4 gap-1">
            {secondaryItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setShowMore(false)}
                className="flex flex-col items-center gap-1 p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-colors"
              >
                <item.icon size={18} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Desktop Secondary Nav (hidden on mobile) */}
      <div className="hidden lg:flex items-center gap-1 px-4 py-1 border-t border-[rgba(139,148,158,0.05)]">
        {secondaryItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="p-2 rounded-lg text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] hover:bg-[var(--color-surface)] transition-colors"
            title={item.label}
          >
            <item.icon size={16} />
          </Link>
        ))}
      </div>
    </header>
  );
}
