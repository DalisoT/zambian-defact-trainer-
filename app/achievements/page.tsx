'use client';

import { useProgress } from '@/context/ProgressContext';
import { ACHIEVEMENTS, Achievement } from '@/lib/achievements';
import { Trophy, Star, Lock, CheckCircle } from 'lucide-react';

export default function AchievementsPage() {
  const { user } = useProgress();

  const unlockedIds = user?.achievements || [];

  const getCategoryColor = (category: Achievement['category']) => {
    switch (category) {
      case 'progress':
        return 'text-blue-400';
      case 'streak':
        return 'text-orange-400';
      case 'drill':
        return 'text-green-400';
      case 'legal':
        return 'text-purple-400';
      case 'special':
        return 'text-yellow-400';
    }
  };

  const getCategoryBg = (category: Achievement['category']) => {
    switch (category) {
      case 'progress':
        return 'bg-blue-400/10 border-blue-400/30';
      case 'streak':
        return 'bg-orange-400/10 border-orange-400/30';
      case 'drill':
        return 'bg-green-400/10 border-green-400/30';
      case 'legal':
        return 'bg-purple-400/10 border-purple-400/30';
      case 'special':
        return 'bg-yellow-400/10 border-yellow-400/30';
    }
  };

  const unlockedCount = unlockedIds.length;
  const totalCount = ACHIEVEMENTS.length;
  const progressPercent = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-accent)]/20 mb-3">
          <Trophy size={32} className="text-[var(--color-accent)]" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Achievements</h1>
        <p className="text-[var(--color-text-secondary)] text-sm mt-1">
          {unlockedCount} of {totalCount} unlocked
        </p>
      </div>

      {/* Progress Bar */}
      <div className="card p-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-[var(--color-text-secondary)]">Overall Progress</span>
          <span className="text-[var(--color-accent)] font-medium">{progressPercent}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card p-4 text-center">
          <CheckCircle size={20} className="mx-auto mb-1 text-[var(--color-success)]" />
          <p className="text-xl font-bold text-[var(--color-text-primary)]">{unlockedCount}</p>
          <p className="text-xs text-[var(--color-text-secondary)]">Unlocked</p>
        </div>
        <div className="card p-4 text-center">
          <Lock size={20} className="mx-auto mb-1 text-[var(--color-text-muted)]" />
          <p className="text-xl font-bold text-[var(--color-text-primary)]">{totalCount - unlockedCount}</p>
          <p className="text-xs text-[var(--color-text-secondary)]">Locked</p>
        </div>
        <div className="card p-4 text-center">
          <Star size={20} className="mx-auto mb-1 text-[var(--color-accent)]" />
          <p className="text-xl font-bold text-[var(--color-text-primary)]">
            {ACHIEVEMENTS.filter(a => unlockedIds.includes(a.id)).reduce((sum, a) => sum + a.xpReward, 0)}
          </p>
          <p className="text-xs text-[var(--color-text-secondary)]">XP Earned</p>
        </div>
      </div>

      {/* Achievements by Category */}
      {(['progress', 'streak', 'drill', 'legal', 'special'] as const).map(category => {
        const categoryAchievements = ACHIEVEMENTS.filter(a => a.category === category);
        const categoryUnlocked = categoryAchievements.filter(a => unlockedIds.includes(a.id)).length;

        return (
          <div key={category} className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className={`font-semibold capitalize ${getCategoryColor(category)}`}>
                {category} Achievements
              </h2>
              <span className="text-sm text-[var(--color-text-secondary)]">
                {categoryUnlocked}/{categoryAchievements.length}
              </span>
            </div>

            <div className="space-y-2">
              {categoryAchievements.map(achievement => {
                const isUnlocked = unlockedIds.includes(achievement.id);

                return (
                  <div
                    key={achievement.id}
                    className={`card p-4 border ${isUnlocked ? getCategoryBg(category) : 'opacity-60'}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`text-2xl ${isUnlocked ? '' : 'grayscale opacity-50'}`}>
                        {achievement.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className={`font-medium ${isUnlocked ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'}`}>
                            {achievement.title}
                          </h3>
                          {isUnlocked && (
                            <CheckCircle size={16} className="text-[var(--color-success)]" />
                          )}
                        </div>
                        <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">
                          {achievement.description}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={`badge text-xs ${isUnlocked ? 'bg-[var(--color-accent)] text-[var(--color-secondary)]' : 'bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]'}`}>
                            +{achievement.xpReward} XP
                          </span>
                          {!isUnlocked && (
                            <span className="text-xs text-[var(--color-text-muted)] flex items-center gap-1">
                              <Lock size={12} />
                              Locked
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
