'use client';

import { useProgress } from '@/context/ProgressContext';
import { scenarios } from '@/lib/scenarios';
import { TRAINING_LEVELS, getLevelFromXP, getNextLevel, getXPToNextLevel } from '@/lib/trainingLevels';
import { Flame, Trophy, Zap, Target, TrendingUp, Award, AlertTriangle } from 'lucide-react';

export default function ProgressPage() {
  const { user, isLoading } = useProgress();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const completedCount = user?.completedScenarios.length || 0;
  const totalScenarios = scenarios.length;
  const completionPercent = Math.round((completedCount / totalScenarios) * 100);

  const currentLevel = getLevelFromXP(user?.xpTotal || 0);
  const nextLevel = getNextLevel(currentLevel.id);
  const xpNeeded = getXPToNextLevel(user?.xpTotal || 0);

  const xpInCurrentLevel = (user?.xpTotal || 0) - currentLevel.xpRequired;
  const xpForCurrentLevel = nextLevel ? nextLevel.xpRequired - currentLevel.xpRequired : 1;
  const levelProgress = nextLevel ? Math.round((xpInCurrentLevel / xpForCurrentLevel) * 100) : 100;

  const categoryStats = scenarios.reduce((acc, scenario) => {
    const completed = user?.completedScenarios.includes(scenario.id);
    if (!acc[scenario.category]) {
      acc[scenario.category] = { total: 0, completed: 0 };
    }
    acc[scenario.category].total++;
    if (completed) acc[scenario.category].completed++;
    return acc;
  }, {} as Record<string, { total: number; completed: number }>);

  const weakAreas = Object.entries(categoryStats)
    .filter(([, stats]) => {
      const accuracy = stats.total > 0 ? (stats.completed / stats.total) * 100 : 0;
      return accuracy < 60;
    })
    .map(([category]) => category);

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Progress</h1>

      <section className="card p-6 text-center">
        <div className="mb-4">
          <div
            className="w-20 h-20 mx-auto mb-3 rounded-full flex items-center justify-center"
            style={{ backgroundColor: currentLevel.color + '20', border: '2px solid ' + currentLevel.color }}
          >
            <span className="text-2xl">{currentLevel.icon}</span>
          </div>
          <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
            {currentLevel.name}
          </h2>
          <p className="text-[var(--color-text-secondary)]">
            {currentLevel.description}
          </p>
        </div>

        {nextLevel && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-[var(--color-text-secondary)]">Progress to {nextLevel.name}</span>
              <span className="text-[var(--color-accent)]">{levelProgress}%</span>
            </div>
            <div className="progress-bar h-3">
              <div className="progress-bar-fill" style={{ width: levelProgress + '%', backgroundColor: nextLevel.color }} />
            </div>
            <p className="text-xs text-[var(--color-text-muted)]">
              {xpNeeded} XP needed for {nextLevel.name}
            </p>
          </div>
        )}
      </section>

      <section className="grid grid-cols-2 gap-3">
        <div className="card p-4">
          <div className="flex items-center gap-3 mb-2">
            <Flame size={20} className="text-[var(--color-warning)]" />
            <span className="text-sm text-[var(--color-text-secondary)]">Day Streak</span>
          </div>
          <span className="text-3xl font-bold text-[var(--color-text-primary)]">
            {user?.xpStreak || 0}
          </span>
        </div>

        <div className="card p-4">
          <div className="flex items-center gap-3 mb-2">
            <Trophy size={20} className="text-[var(--color-accent)]" />
            <span className="text-sm text-[var(--color-text-secondary)]">Total XP</span>
          </div>
          <span className="text-3xl font-bold text-[var(--color-text-primary)]">
            {user?.xpTotal || 0}
          </span>
        </div>

        <div className="card p-4">
          <div className="flex items-center gap-3 mb-2">
            <Target size={20} className="text-[var(--color-success)]" />
            <span className="text-sm text-[var(--color-text-secondary)]">Completed</span>
          </div>
          <span className="text-3xl font-bold text-[var(--color-text-primary)]">
            {completedCount}/{totalScenarios}
          </span>
        </div>

        <div className="card p-4">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp size={20} className="text-[var(--color-primary)]" />
            <span className="text-sm text-[var(--color-text-secondary)]">Completion</span>
          </div>
          <span className="text-3xl font-bold text-[var(--color-text-primary)]">
            {completionPercent}%
          </span>
        </div>
      </section>

      <section className="card p-5">
        <h2 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
          <Award size={18} className="text-[var(--color-accent)]" />
          Category Progress
        </h2>

        <div className="space-y-4">
          {Object.entries(categoryStats).map(([category, stats]) => {
            const percent = Math.round((stats.completed / stats.total) * 100);
            return (
              <div key={category}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--color-text-secondary)]">{category}</span>
                  <span className="text-[var(--color-text-primary)]">
                    {stats.completed}/{stats.total}
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-bar-fill"
                    style={{ width: percent + '%' }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="card p-5">
        <h2 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
          <AlertTriangle size={18} className="text-[var(--color-warning)]" />
          Performance Heatmap
        </h2>

        <div className="grid grid-cols-3 gap-2 mb-4">
          {Object.entries(categoryStats)
            .sort((a, b) => {
              const aPercent = a[1].total > 0 ? (a[1].completed / a[1].total) * 100 : 0;
              const bPercent = b[1].total > 0 ? (b[1].completed / b[1].total) * 100 : 0;
              return aPercent - bPercent;
            })
            .map(([category, stats]) => {
              const accuracy = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
              const isWeak = accuracy < 60;
              const isStrong = accuracy >= 80;

              return (
                <div
                  key={category}
                  className={'p-3 rounded-lg text-center transition-all ' + (
                    isWeak
                      ? 'bg-[var(--color-error)]/20 border border-[var(--color-error)]/30'
                      : isStrong
                      ? 'bg-[var(--color-success)]/20 border border-[var(--color-success)]/30'
                      : 'bg-[var(--color-warning)]/20 border border-[var(--color-warning)]/30'
                  )}
                >
                  <p className={'text-lg font-bold ' + (
                    isWeak
                      ? 'text-[var(--color-error)]'
                      : isStrong
                      ? 'text-[var(--color-success)]'
                      : 'text-[var(--color-warning)]'
                  )}>
                    {accuracy}%
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] truncate">
                    {category.length > 10 ? category.substring(0, 10) + '...' : category}
                  </p>
                </div>
              );
            })}
        </div>

        <div className="flex items-center justify-center gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-[var(--color-success)]/40" />
            <span className="text-[var(--color-text-muted)]">80%+ Mastered</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-[var(--color-warning)]/40" />
            <span className="text-[var(--color-text-muted)]">60-79%</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-[var(--color-error)]/40" />
            <span className="text-[var(--color-text-muted)]">&lt;60%</span>
          </div>
        </div>

        {weakAreas.length > 0 && (
          <div className="mt-4 p-3 rounded-lg bg-[var(--color-error)]/10 border border-[var(--color-error)]/30">
            <p className="text-sm font-medium text-[var(--color-error)] flex items-center gap-2">
              <AlertTriangle size={16} />
              Areas needing attention:
            </p>
            <p className="text-xs text-[var(--color-text-secondary)] mt-1">
              {weakAreas.slice(0, 3).join(', ')}
            </p>
          </div>
        )}
      </section>

      <section className="card p-5">
        <h2 className="font-semibold text-[var(--color-text-primary)] mb-4">
          Training Level Progression
        </h2>

        <div className="space-y-2">
          {TRAINING_LEVELS.map((level) => {
            const isCurrentLevel = level.id === currentLevel.id;
            const isUnlocked = (user?.xpTotal || 0) >= level.xpRequired;

            return (
              <div
                key={level.id}
                className={'flex items-center gap-3 p-3 rounded-lg transition-colors ' + (
                  isCurrentLevel
                    ? 'bg-[var(--color-surface-elevated)] border border-[var(--color-accent)]'
                    : isUnlocked
                    ? 'bg-[var(--color-surface-hover)]'
                    : 'opacity-50'
                )}
              >
                <div
                  className={'w-10 h-10 rounded-full flex items-center justify-center text-lg ' + (
                    isCurrentLevel ? 'animate-pulse-subtle' : ''
                  )}
                  style={{
                    backgroundColor: isUnlocked ? level.color + '20' : 'var(--color-surface)',
                    border: '2px solid ' + (isCurrentLevel ? level.color : isUnlocked ? level.color + '60' : 'var(--color-border)')
                  }}
                >
                  {level.icon}
                </div>
                <div className="flex-1">
                  <p className={'font-medium ' + (isCurrentLevel ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]')}>
                    {level.name}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {level.xpRequired} XP required
                  </p>
                </div>
                {isCurrentLevel && (
                  <span className="badge bg-[var(--color-accent)] text-[var(--color-secondary)]">
                    Current
                  </span>
                )}
                {isUnlocked && !isCurrentLevel && (
                  <Zap size={16} className="text-[var(--color-success)]" />
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}