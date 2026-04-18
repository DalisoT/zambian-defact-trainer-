'use client';

import Link from 'next/link';
import { Shield, Lock, CheckCircle, AlertCircle } from 'lucide-react';

interface ScenarioCardProps {
  id: string;
  title: string;
  role: 'officer' | 'soldier' | 'both';
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  isCompleted?: boolean;
  isLocked?: boolean;
  cooldownUntil?: string | null;
  attemptCount?: number;
  courseId?: string;
}

export default function ScenarioCard({
  id,
  title,
  role,
  difficulty,
  category,
  isCompleted,
  isLocked,
  cooldownUntil,
  attemptCount = 0,
  courseId,
}: ScenarioCardProps) {
  const isOnCooldown = cooldownUntil && new Date(cooldownUntil) > new Date();

  const roleColors = {
    officer: 'badge-officer',
    soldier: 'badge-soldier',
    both: 'bg-[var(--color-secondary)] text-[var(--color-accent)]',
  };

  const difficultyColors = {
    easy: 'badge-difficulty-easy',
    medium: 'badge-difficulty-medium',
    hard: 'badge-difficulty-hard',
  };

  const formatRole = (r: string) => {
    if (r === 'both') return 'All Ranks';
    return r.charAt(0).toUpperCase() + r.slice(1);
  };

  const scenarioHref = courseId ? `/courses/${courseId}/scenarios/${id}` : `/scenarios/${id}`;

  return (
    <Link href={isLocked && !isOnCooldown ? '#' : scenarioHref}>
      <div
        className={`card p-4 transition-all duration-150 ${
          isLocked && !isOnCooldown
            ? 'opacity-50 cursor-not-allowed'
            : isCompleted
            ? 'border-[var(--color-success)]'
            : 'hover:translate-y-[-2px]'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Shield size={18} className="text-[var(--color-accent)] flex-shrink-0" />
              <h3 className="font-semibold text-[var(--color-text-primary)] truncate">
                {title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className={`badge ${roleColors[role]}`}>
                {formatRole(role)}
              </span>
              <span className={`badge ${difficultyColors[difficulty]}`}>
                {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
              </span>
              <span className="px-2 py-0.5 rounded bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)]">
                {category}
              </span>
            </div>

            {attemptCount > 0 && (
              <p className="mt-2 text-xs text-[var(--color-text-secondary)]">
                {attemptCount.toLocaleString()} attempts
              </p>
            )}
          </div>

          <div className="flex flex-col items-center gap-1">
            {isCompleted ? (
              <CheckCircle size={24} className="text-[var(--color-success)]" />
            ) : isOnCooldown ? (
              <div className="flex flex-col items-center text-[var(--color-warning)]">
                <Lock size={20} />
                <span className="text-xs">24h</span>
              </div>
            ) : isLocked ? (
              <Lock size={24} className="text-[var(--color-text-muted)]" />
            ) : (
              <AlertCircle size={24} className="text-[var(--color-text-secondary)]" />
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
