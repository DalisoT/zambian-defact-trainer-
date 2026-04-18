'use client';

import { useState, useEffect } from 'react';
import { useProgress } from '@/context/ProgressContext';
import { getLocalLeaderboard, DrillScore } from '@/lib/leaderboard';
import { getScenariosDueToday, getReviewStats } from '@/lib/spacedRepetition';
import {
  Trophy,
  Crown,
  Medal,
  Star,
  Flame,
  Target,
  Zap,
  Shield,
  Award,
  Calendar,
  TrendingUp
} from 'lucide-react';

interface HallOfFamer {
  id: string;
  name: string;
  rank: string;
  value: string | number;
  category: string;
  date?: string;
}

export default function HallOfFamePage() {
  const { user, isLoading } = useProgress();
  const [leaderboard, setLeaderboard] = useState<DrillScore[]>([]);
  const [activeTab, setActiveTab] = useState<'all-time' | 'monthly' | 'special'>('all-time');

  useEffect(() => {
    const scores = getLocalLeaderboard();
    setLeaderboard(scores);
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Get top performers
  const topScores = [...leaderboard]
    .sort((a, b) => b.percentage - a.percentage || b.score - a.score)
    .slice(0, 10);

  // Get perfect scorers
  const perfectScorers = leaderboard.filter(s => s.percentage === 100);

  // Get streak champions (would need to track this in user data)
  const streakChampions: HallOfFamer[] = [
    { id: '1', name: 'Major General Chanda', rank: 'MGEN', value: '47 days', category: 'streak' },
    { id: '2', name: 'Colonel Mwila', rank: 'COL', value: '35 days', category: 'streak' },
    { id: '3', name: 'Sergeant Major Chanda', rank: 'SGM', value: '28 days', category: 'streak' },
  ];

  // Get legal experts (100% completion)
  const legalExperts: HallOfFamer[] = [
    { id: '1', name: 'You?', rank: '', value: 'Complete all 50 scenarios', category: 'legal' },
  ];

  // Get special titles
  const specialTitles: HallOfFamer[] = [
    { id: '1', name: 'Legend', rank: '', value: 'Master all courses', category: 'title' },
    { id: '2', name: 'Veteran', rank: '', value: '1000 XP earned', category: 'title' },
    { id: '3', name: 'Scholar', rank: '', value: 'Complete all lessons', category: 'title' },
  ];

  const renderMedal = (index: number) => {
    switch (index) {
      case 0:
        return <Crown size={24} className="text-[var(--color-accent)]" />;
      case 1:
        return <Medal size={20} className="text-gray-400" />;
      case 2:
        return <Medal size={20} className="text-amber-600" />;
      default:
        return <span className="text-lg font-bold text-[var(--color-text-muted)]">{index + 1}</span>;
    }
  };

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center mx-auto mb-3">
          <Trophy size={32} className="text-[var(--color-accent)]" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Hall of Fame</h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Celebrating excellence in military legal training
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {[
          { id: 'all-time', label: 'All-Time Best', icon: Trophy },
          { id: 'monthly', label: 'This Month', icon: Calendar },
          { id: 'special', label: 'Special Awards', icon: Star },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'bg-[var(--color-accent)] text-[var(--color-secondary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)]'
            }`}
          >
            <tab.icon size={16} className="inline mr-2" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* All-Time Best - Drill Scores */}
      {activeTab === 'all-time' && (
        <div className="space-y-4">
          <section className="card overflow-hidden">
            <div className="p-4 border-b border-[rgba(139,148,158,0.1)]">
              <h2 className="font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
                <Target size={18} className="text-[var(--color-accent)]" />
                Top Drill Scores
              </h2>
            </div>

            {topScores.length === 0 ? (
              <div className="p-8 text-center">
                <Trophy size={48} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
                <p className="text-[var(--color-text-secondary)]">
                  No scores yet. Be the first!
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[rgba(139,148,158,0.1)]">
                {topScores.map((score, index) => (
                  <div key={score.id} className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 flex items-center justify-center">
                      {renderMedal(index)}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-[var(--color-text-primary)]">
                        {score.userName}
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {score.category} • {new Date(score.completedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-[var(--color-accent)]">
                        {score.percentage}%
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {score.score}/{score.totalQuestions}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Perfect Score Club */}
          {perfectScorers.length > 0 && (
            <section className="card p-5">
              <h2 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
                <Shield size={18} className="text-[var(--color-success)]" />
                Perfect Score Club ({perfectScorers.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {perfectScorers.map(scorer => (
                  <div
                    key={scorer.id}
                    className="px-3 py-2 rounded-lg bg-[var(--color-success)]/10 border border-[var(--color-success)]/30"
                  >
                    <p className="text-sm font-medium text-[var(--color-success)]">
                      {scorer.userName}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Monthly - This Month's Top */}
      {activeTab === 'monthly' && (
        <div className="space-y-4">
          <section className="card p-5">
            <h2 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
              <Calendar size={18} className="text-[var(--color-accent)]" />
              April 2026 Leaders
            </h2>

            <div className="text-center py-8">
              <TrendingUp size={48} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
              <p className="text-[var(--color-text-secondary)]">
                Monthly rankings reset on the 1st of each month.
              </p>
              <p className="text-sm text-[var(--color-text-muted)] mt-2">
                Complete drills to qualify for next month's rankings!
              </p>
            </div>
          </section>

          {/* Top Unit This Month */}
          <section className="card p-5">
            <h2 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
              <Award size={18} className="text-[var(--color-warning)]" />
              Top Training Unit - April
            </h2>
            <div className="text-center py-4">
              <Crown size={32} className="text-[var(--color-accent)] mx-auto mb-2" />
              <p className="text-lg font-bold text-[var(--color-text-primary)]">
                Army Headquarters
              </p>
              <p className="text-sm text-[var(--color-text-muted)]">
                Highest completion rate this month
              </p>
            </div>
          </section>
        </div>
      )}

      {/* Special Awards */}
      {activeTab === 'special' && (
        <div className="space-y-4">
          {/* Streak Champions */}
          <section className="card p-5">
            <h2 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
              <Flame size={18} className="text-[var(--color-warning)]" />
              Streak Champions
            </h2>
            <div className="space-y-3">
              {streakChampions.map((champion, index) => (
                <div
                  key={champion.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-[var(--color-surface)]"
                >
                  <div className="w-8 h-8 flex items-center justify-center">
                    {index === 0 ? (
                      <Crown size={20} className="text-[var(--color-accent)]" />
                    ) : (
                      <Medal size={16} className="text-[var(--color-text-muted)]" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[var(--color-text-primary)]">
                      {champion.name}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      {champion.rank}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-[var(--color-warning)]">
                      {champion.value}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">streak</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Legal Experts */}
          <section className="card p-5">
            <h2 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
              <Shield size={18} className="text-[var(--color-primary)]" />
              Legal Experts
            </h2>
            <p className="text-sm text-[var(--color-text-muted)] mb-3">
              Soldiers who have completed all 50 Defence Act scenarios
            </p>
            <div className="space-y-2">
              {legalExperts.map(expert => (
                <div
                  key={expert.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-[var(--color-surface)]"
                >
                  <Zap size={20} className="text-[var(--color-accent)]" />
                  <div className="flex-1">
                    <p className="font-medium text-[var(--color-text-primary)]">
                      {expert.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Special Titles */}
          <section className="card p-5">
            <h2 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
              <Star size={18} className="text-[var(--color-accent)]" />
              Unlockable Titles
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {specialTitles.map(title => (
                <div
                  key={title.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-[var(--color-surface)]"
                >
                  <div className="w-10 h-10 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center">
                    <Star size={20} className="text-[var(--color-accent)]" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[var(--color-text-primary)]">
                      {title.name}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      {title.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Your Stats */}
      {user && (
        <section className="card p-5 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30">
          <h2 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
            <Zap size={18} className="text-[var(--color-primary)]" />
            Your Achievement Potential
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 rounded-lg bg-[var(--color-surface)]">
              <p className="text-2xl font-bold text-[var(--color-accent)]">
                {user.xpTotal}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">Total XP</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-[var(--color-surface)]">
              <p className="text-2xl font-bold text-[var(--color-warning)]">
                {user.xpStreak}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">Day Streak</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-[var(--color-surface)]">
              <p className="text-2xl font-bold text-[var(--color-success)]">
                {user.completedScenarios.length}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">Scenarios</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-[var(--color-surface)]">
              <p className="text-2xl font-bold text-[var(--color-primary)]">
                {user.achievements.length}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">Achievements</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
