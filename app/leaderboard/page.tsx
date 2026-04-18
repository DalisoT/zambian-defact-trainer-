'use client';

import { useState, useEffect } from 'react';
import { useProgress } from '@/context/ProgressContext';
import { getTopScoresByCategory, getUserBestScore, getUserRank, DrillScore } from '@/lib/leaderboard';
import { Trophy, Medal, Target, Crown, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function LeaderboardPage() {
  const { user } = useProgress();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [scores, setScores] = useState<DrillScore[]>([]);
  const [userBest, setUserBest] = useState<DrillScore | null>(null);
  const [userRank, setUserRank] = useState(0);

  const categories = ['All', 'Disobedience', 'Insubordination', 'Desertion', 'Aiding Enemy', 'Malingering', 'Property', 'Conduct to Prejudice'];

  useEffect(() => {
    const topScores = getTopScoresByCategory(selectedCategory, 20);
    setScores(topScores);

    if (user) {
      const best = getUserBestScore(user.id);
      setUserBest(best);
      const rank = getUserRank(user.id);
      setUserRank(rank);
    }
  }, [selectedCategory, user]);

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Crown size={20} className="text-yellow-400" />;
      case 1:
        return <Medal size={20} className="text-gray-300" />;
      case 2:
        return <Medal size={20} className="text-amber-600" />;
      default:
        return <span className="w-6 text-center text-[var(--color-text-muted)]">{index + 1}</span>;
    }
  };

  const getRankBg = (index: number) => {
    switch (index) {
      case 0:
        return 'bg-yellow-400/10 border-yellow-400/30';
      case 1:
        return 'bg-gray-300/10 border-gray-300/30';
      case 2:
        return 'bg-amber-600/10 border-amber-600/30';
      default:
        return 'bg-[var(--color-surface)] border-transparent';
    }
  };

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <Link
        href="/drill"
        className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
      >
        <ChevronLeft size={20} />
        <span>Back to Drill</span>
      </Link>

      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-accent)]/20 mb-3">
          <Trophy size={32} className="text-[var(--color-accent)]" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Drill Leaderboard</h1>
        <p className="text-[var(--color-text-secondary)] text-sm mt-1">
          Top performers in drill mode
        </p>
      </div>

      {/* User's Best */}
      {user && userBest && (
        <div className="card p-4 border-[var(--color-accent)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[var(--color-text-secondary)]">Your Best Score</p>
              <p className="text-2xl font-bold text-[var(--color-accent)]">
                {userBest.score}/{userBest.totalQuestions} ({userBest.percentage}%)
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-[var(--color-text-secondary)]">Your Rank</p>
              <p className="text-xl font-bold text-[var(--color-text-primary)]">
                #{userRank || '—'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              selectedCategory === category
                ? 'bg-[var(--color-accent)] text-[var(--color-secondary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)]'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Leaderboard */}
      {scores.length > 0 ? (
        <div className="space-y-2">
          {scores.map((score, index) => {
            const isCurrentUser = user?.id === score.userId;

            return (
              <div
                key={score.id}
                className={`card p-4 border ${getRankBg(index)} ${isCurrentUser ? 'ring-2 ring-[var(--color-accent)]' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-8 flex justify-center">
                    {getRankIcon(index)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className={`font-medium ${isCurrentUser ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-primary)]'}`}>
                        {isCurrentUser ? 'You' : score.userName}
                      </p>
                      {index < 3 && (
                        <span className="badge bg-[var(--color-accent)]/20 text-[var(--color-accent)] text-xs">
                          Top {index + 1}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      {score.category} • {new Date(score.completedAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <p className="text-lg font-bold text-[var(--color-text-primary)]">
                        {score.percentage}%
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {score.score}/{score.totalQuestions}
                      </p>
                    </div>
                    <Target size={20} className="text-[var(--color-accent)]" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card p-8 text-center">
          <Target size={48} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
          <h2 className="text-lg font-medium text-[var(--color-text-primary)] mb-2">
            No Scores Yet
          </h2>
          <p className="text-[var(--color-text-secondary)] mb-4">
            Complete drill sessions to appear on the leaderboard.
          </p>
          <Link href="/drill" className="btn btn-primary">
            Start Drill
          </Link>
        </div>
      )}
    </div>
  );
}
