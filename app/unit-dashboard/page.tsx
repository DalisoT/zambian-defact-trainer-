'use client';

import { useState, useEffect } from 'react';
import { useProgress } from '@/context/ProgressContext';
import {
  getUnitLeaderboard,
  getUnitStats,
  recordUnitActivity,
  UnitLeaderboardEntry,
  UnitStats
} from '@/lib/unitAnalytics';
import {
  Trophy,
  Users,
  TrendingUp,
  Calendar,
  ChevronDown,
  ChevronUp,
  Crown,
  Medal,
  Target,
  Download,
  Shield,
  Activity
} from 'lucide-react';
import Link from 'next/link';

export default function UnitDashboardPage() {
  const { user, isLoading } = useProgress();
  const [unitLeaderboard, setUnitLeaderboard] = useState<UnitLeaderboardEntry[]>([]);
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);
  const [unitStats, setUnitStats] = useState<UnitStats | null>(null);
  const [expandedUnits, setExpandedUnits] = useState<Set<string>>(new Set());

  // Record user activity on load
  useEffect(() => {
    if (user?.isVerified && user.id) {
      recordUnitActivity(
        user.id,
        user.name,
        user.serviceNumber,
        user.unit,
        user.verifiedRank || 'Unknown',
        user.xpTotal,
        user.completedScenarios
      );
    }
  }, [user]);

  // Load leaderboard
  useEffect(() => {
    const leaderboard = getUnitLeaderboard();
    setUnitLeaderboard(leaderboard);
  }, []);

  // Load selected unit stats
  useEffect(() => {
    if (selectedUnit) {
      const stats = getUnitStats(selectedUnit);
      setUnitStats(stats);
    }
  }, [selectedUnit]);

  const toggleExpand = (unitName: string) => {
    const newExpanded = new Set(expandedUnits);
    if (newExpanded.has(unitName)) {
      newExpanded.delete(unitName);
    } else {
      newExpanded.add(unitName);
      setSelectedUnit(unitName);
    }
    setExpandedUnits(newExpanded);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Check if user has command-level access (Officer or Sergeant and above)
  const hasCommandAccess = user?.trainingRole === 'officer' ||
    ['sgm', 'wo1', 'wo2', 'ssgt', 'sgt'].includes(user?.verifiedRank || '');

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown size={20} className="text-[var(--color-accent)]" />;
      case 2:
        return <Medal size={18} className="text-gray-400" />;
      case 3:
        return <Medal size={18} className="text-amber-600" />;
      default:
        return <span className="text-sm font-bold text-[var(--color-text-muted)]">{rank}</span>;
    }
  };

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Unit Dashboard
          </h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Training performance by unit
          </p>
        </div>
        <Link
          href="/profile"
          className="btn btn-secondary py-2 px-4 flex items-center gap-2"
        >
          <Shield size={16} />
          My Profile
        </Link>
      </div>

      {/* Command Access Notice */}
      {!hasCommandAccess && (
        <div className="card p-4 bg-[var(--color-warning)]/10 border border-[var(--color-warning)]/30">
          <p className="text-sm text-[var(--color-warning)]">
            <strong>Note:</strong> Unit-level analytics are available to NCOs and Officers.
            Your individual progress is still tracked.
          </p>
        </div>
      )}

      {/* Unit Leaderboard */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-[rgba(139,148,158,0.1)]">
          <h2 className="font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
            <Trophy size={18} className="text-[var(--color-accent)]" />
            Unit Rankings
          </h2>
        </div>

        {unitLeaderboard.length === 0 ? (
          <div className="p-8 text-center">
            <Users size={48} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
            <p className="text-[var(--color-text-secondary)]">
              No unit data available yet.
            </p>
            <p className="text-sm text-[var(--color-text-muted)] mt-2">
              Complete scenarios to see your unit's ranking.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[rgba(139,148,158,0.1)]">
            {unitLeaderboard.map((unit) => (
              <div key={unit.unitName}>
                {/* Unit Row */}
                <button
                  onClick={() => toggleExpand(unit.unitName)}
                  className="w-full p-4 flex items-center gap-4 hover:bg-[var(--color-surface-hover)] transition-colors"
                >
                  <div className="w-8 flex justify-center">
                    {getRankIcon(unit.rank)}
                  </div>

                  <div className="flex-1 text-left">
                    <p className="font-medium text-[var(--color-text-primary)]">
                      {unit.unitName}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-[var(--color-text-muted)] mt-1">
                      <span className="flex items-center gap-1">
                        <Users size={12} />
                        {unit.totalMembers} soldiers
                      </span>
                      <span className="flex items-center gap-1">
                        <Activity size={12} />
                        {unit.activeToday} active today
                      </span>
                    </div>
                  </div>

                  <div className="text-right mr-4">
                    <p className="text-xl font-bold text-[var(--color-accent)]">
                      {unit.completionRate}%
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">completion</p>
                  </div>

                  <div className="text-right mr-4">
                    <p className="text-lg font-bold text-[var(--color-text-primary)]">
                      {unit.averageXP}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">avg XP</p>
                  </div>

                  <div className="text-[var(--color-text-muted)]">
                    {expandedUnits.has(unit.unitName) ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </div>
                </button>

                {/* Expanded Details */}
                {expandedUnits.has(unit.unitName) && unitStats && (
                  <div className="p-4 bg-[var(--color-surface-elevated)] border-t border-[rgba(139,148,158,0.1)]">
                    {/* Top Performers */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-[var(--color-text-secondary)] mb-2 flex items-center gap-1">
                        <Crown size={14} className="text-[var(--color-accent)]" />
                        Top Performers
                      </h4>
                      <div className="space-y-2">
                        {unitStats.topPerformers.slice(0, 3).map((performer, idx) => (
                          <div
                            key={performer.userId}
                            className="flex items-center gap-3 p-2 rounded-lg bg-[var(--color-surface)]"
                          >
                            <span className="w-6 text-center font-bold text-sm text-[var(--color-text-muted)]">
                              {idx + 1}
                            </span>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-[var(--color-text-primary)]">
                                {performer.userName}
                              </p>
                              <p className="text-xs text-[var(--color-text-muted)]">
                                {performer.rank} • {performer.completedScenarios}/{performer.totalScenarios} scenarios
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold text-[var(--color-accent)]">
                                {performer.xpTotal} XP
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Weakest Categories */}
                    {unitStats.weakestCategories.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-[var(--color-text-secondary)] mb-2 flex items-center gap-1">
                          <Target size={14} className="text-[var(--color-warning)]" />
                          Areas Needing Attention
                        </h4>
                        <div className="space-y-2">
                          {unitStats.weakestCategories.map((cat) => (
                            <div
                              key={cat.category}
                              className="flex items-center gap-3 p-2 rounded-lg bg-[var(--color-surface)]"
                            >
                              <div className="flex-1">
                                <p className="text-sm text-[var(--color-text-primary)]">
                                  {cat.category}
                                </p>
                                <div className="progress-bar h-1.5 mt-1">
                                  <div
                                    className="progress-bar-fill bg-[var(--color-warning)]"
                                    style={{ width: `${cat.rate}%` }}
                                  />
                                </div>
                              </div>
                              <span className="text-sm font-bold text-[var(--color-warning)]">
                                {cat.rate}%
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <p className="text-xs text-[var(--color-text-muted)] mt-4 text-right">
                      Last updated: {new Date(unitStats.lastUpdated).toLocaleString()}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* My Unit Stats */}
      {user?.unit && user.unit !== 'ZDF Unit' && (
        <section className="card p-5">
          <h2 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-[var(--color-primary)]" />
            Your Unit: {user.unit}
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 rounded-lg bg-[var(--color-surface)]">
              <p className="text-3xl font-bold text-[var(--color-accent)]">
                {unitLeaderboard.find(u => u.unitName === user.unit)?.rank || '-'}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">Unit Rank</p>
            </div>

            <div className="text-center p-4 rounded-lg bg-[var(--color-surface)]">
              <p className="text-3xl font-bold text-[var(--color-primary)]">
                {unitLeaderboard.find(u => u.unitName === user.unit)?.completionRate || 0}%
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">Completion Rate</p>
            </div>

            <div className="text-center p-4 rounded-lg bg-[var(--color-surface)]">
              <p className="text-3xl font-bold text-[var(--color-success)]">
                {unitLeaderboard.find(u => u.unitName === user.unit)?.averageXP || 0}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">Avg Unit XP</p>
            </div>

            <div className="text-center p-4 rounded-lg bg-[var(--color-surface)]">
              <p className="text-3xl font-bold text-[var(--color-warning)]">
                {unitLeaderboard.find(u => u.unitName === user.unit)?.activeToday || 0}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">Active Today</p>
            </div>
          </div>
        </section>
      )}

      {/* Info Card */}
      <section className="card p-4 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30">
        <div className="flex items-start gap-3">
          <Calendar size={20} className="text-[var(--color-primary)] mt-0.5" />
          <div>
            <p className="text-sm font-medium text-[var(--color-text-primary)]">
              Monthly Rankings
            </p>
            <p className="text-xs text-[var(--color-text-secondary)] mt-1">
              Unit rankings reset at the end of each month. Top-performing units receive recognition
              badges. Your individual contribution matters to your unit's success!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
