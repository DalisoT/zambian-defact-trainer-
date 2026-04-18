'use client';

import { useState, useEffect } from 'react';
import { useProgress } from '@/context/ProgressContext';
import { useDailyChallenge } from '@/hooks/useDailyChallenge';
import { scenarios } from '@/lib/scenarios';
import ScenarioCard from '@/components/ScenarioCard';
import MilitaryLoginModal from '@/components/MilitaryLoginModal';
import { Flame, Trophy, Zap, ChevronRight, BookOpen, CheckCircle, Calendar, Shield, Star, LogIn } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const { user, displayInfo, currentLevelData, isLoading } = useProgress();
  const { dailyChallenge, todaysScenario, canEarnBonus } = useDailyChallenge();
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Show login modal if not verified
  useEffect(() => {
    if (!isLoading && user && !user.isVerified) {
      setShowLoginModal(true);
    } else if (!isLoading && !user) {
      setShowLoginModal(true);
    }
  }, [isLoading, user]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Not logged in - show welcome screen
  if (!user?.isVerified) {
    return (
      <>
        <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
          {/* Welcome Banner */}
          <section className="card p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-[var(--color-primary)] flex items-center justify-center mx-auto mb-4">
              <Shield size={40} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
              Welcome to ZDF Academy
            </h1>
            <p className="text-[var(--color-text-secondary)] mb-6">
              Military Legal Training System for the Zambia Defence Force
            </p>
            <button
              onClick={() => setShowLoginModal(true)}
              className="btn btn-accent py-4 px-8 text-lg flex items-center gap-2 mx-auto"
            >
              <LogIn size={20} />
              Military Personnel Login
            </button>
            <p className="text-xs text-[var(--color-text-muted)] mt-4">
              Demo credentials: ZDF-001 / NRC-001
            </p>
          </section>

          {/* Features */}
          <section className="grid grid-cols-2 gap-4">
            <div className="card p-4 text-center">
              <BookOpen size={32} className="mx-auto mb-2 text-[var(--color-primary)]" />
              <p className="font-medium text-[var(--color-text-primary)]">50+ Scenarios</p>
              <p className="text-xs text-[var(--color-text-secondary)]">Realistic military situations</p>
            </div>
            <div className="card p-4 text-center">
              <Star size={32} className="mx-auto mb-2 text-[var(--color-accent)]" />
              <p className="font-medium text-[var(--color-text-primary)]">Training Levels</p>
              <p className="text-xs text-[var(--color-text-secondary)]">Track your mastery</p>
            </div>
          </section>
        </div>

        <MilitaryLoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
      </>
    );
  }

  const completedCount = user?.completedScenarios.length || 0;
  const totalScenarios = scenarios.length;
  const progressPercent = Math.round((completedCount / totalScenarios) * 100);

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Welcome Banner */}
      <section className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="badge bg-[var(--color-primary)]/20 text-[var(--color-primary)]">
                <Shield size={12} className="mr-1" />
                Verified Personnel
              </span>
            </div>
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
              {user?.name}
            </h1>
            <p className="text-sm text-[var(--color-text-secondary)]">
              {displayInfo?.verifiedRank} • {user?.unit}
            </p>
          </div>

          {/* Training Level Badge */}
          <div className="flex flex-col items-center">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
              style={{ backgroundColor: `${currentLevelData?.color}20` }}
            >
              {currentLevelData?.icon}
            </div>
            <span className="text-xs font-medium text-[var(--color-text-primary)] mt-1">
              {currentLevelData?.name}
            </span>
          </div>
        </div>

        {/* XP Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-[var(--color-text-secondary)]">Training Progress</span>
            <span className="text-[var(--color-accent)] font-medium">
              {user?.xpTotal || 0} XP
            </span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{ width: `${progressPercent}%`, backgroundColor: currentLevelData?.color }}
            />
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-[var(--color-text-muted)]">
              {completedCount}/{totalScenarios} scenarios
            </span>
            {currentLevelData && (
              <span className="text-[var(--color-text-secondary)]">
                {displayInfo?.xpToNextLevel} XP to {currentLevelData.name}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="grid grid-cols-3 gap-3">
        <div className="card p-4 flex flex-col items-center text-center">
          <Flame size={24} className="text-[var(--color-warning)] mb-2" />
          <span className="text-2xl font-bold text-[var(--color-text-primary)]">
            {user?.xpStreak || 0}
          </span>
          <span className="text-xs text-[var(--color-text-secondary)]">Day Streak</span>
        </div>

        <div className="card p-4 flex flex-col items-center text-center">
          <Trophy size={24} className="text-[var(--color-accent)] mb-2" />
          <span className="text-2xl font-bold text-[var(--color-text-primary)]">
            {user?.xpTotal || 0}
          </span>
          <span className="text-xs text-[var(--color-text-secondary)]">Total XP</span>
        </div>

        <div className="card p-4 flex flex-col items-center text-center">
          <Zap size={24} className="text-[var(--color-success)] mb-2" />
          <span className="text-2xl font-bold text-[var(--color-text-primary)]">
            {completedCount}
          </span>
          <span className="text-xs text-[var(--color-text-secondary)]">Completed</span>
        </div>
      </section>

      {/* Daily Challenge */}
      {todaysScenario && (
        <section className={`card p-5 border-l-4 ${dailyChallenge?.completed ? 'border-[var(--color-success)]' : 'border-[var(--color-accent)]'}`}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
              <Calendar size={18} className="text-[var(--color-accent)]" />
              Daily Challenge
              {dailyChallenge?.completed && (
                <CheckCircle size={18} className="text-[var(--color-success)]" />
              )}
            </h2>
            {canEarnBonus ? (
              <span className="badge bg-[var(--color-accent)] text-[var(--color-secondary)]">
                +75 XP Bonus
              </span>
            ) : dailyChallenge?.completed ? (
              <span className="badge bg-[var(--color-success)] text-white">
                Completed
              </span>
            ) : null}
          </div>

          <div className="mb-4">
            <p className="font-medium text-[var(--color-text-primary)] mb-1">
              {todaysScenario.title}
            </p>
            <p className="text-sm text-[var(--color-text-secondary)] mb-2">
              {todaysScenario.situation.substring(0, 120)}...
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className={`badge ${
                todaysScenario.difficulty === 'easy' ? 'badge-difficulty-easy' :
                todaysScenario.difficulty === 'medium' ? 'badge-difficulty-medium' :
                'badge-difficulty-hard'
              }`}>
                {todaysScenario.difficulty}
              </span>
              <span className="px-2 py-0.5 rounded bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)]">
                {todaysScenario.category}
              </span>
            </div>
          </div>

          {dailyChallenge?.completed ? (
            <div className="flex items-center justify-center gap-2 py-3 bg-[var(--color-success)]/10 rounded-lg">
              <CheckCircle size={20} className="text-[var(--color-success)]" />
              <span className="font-medium text-[var(--color-success)]">
                Challenge Complete! +75 XP Earned
              </span>
            </div>
          ) : (
            <Link
              href={`/scenarios/${todaysScenario.id}`}
              className="btn btn-accent w-full justify-between group"
            >
              <span>Start Challenge</span>
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </section>
      )}

      {/* Continue Learning */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
            <BookOpen size={18} className="text-[var(--color-primary)]" />
            Continue Learning
          </h2>
          <Link
            href="/scenarios"
            className="text-sm text-[var(--color-accent)] hover:underline"
          >
            View All
          </Link>
        </div>

        <div className="space-y-3 stagger-children">
          {scenarios.slice(0, 3).map((scenario) => (
            <div key={scenario.id} className="animate-fade-in-up">
              <ScenarioCard
                id={scenario.id}
                title={scenario.title}
                role={scenario.role}
                difficulty={scenario.difficulty}
                category={scenario.category}
                isCompleted={user?.completedScenarios.includes(scenario.id)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Login Modal */}
      <MilitaryLoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </div>
  );
}
