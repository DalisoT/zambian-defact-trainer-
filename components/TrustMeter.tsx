'use client';

import { useProgress } from '@/context/ProgressContext';
import {
  calculateTrustScore,
  calculateTrustLevel,
  getTrustDescription,
  getTrustColor,
  TRUST_LEVELS,
  TRUST_FEATURES,
  TrustLevel,
} from '@/lib/trustMeter';
import { Shield, TrendingUp, CheckCircle, Star } from 'lucide-react';

export default function TrustMeter() {
  const { user } = useProgress();

  if (!user) return null;

  const completedScenarios = user.completedScenarios || [];
  const consecutiveFailures = Object.values(user.consecutiveFailures || {}).reduce((a, b) => a + b, 0);

  // Calculate trust metrics
  const totalScenarios = completedScenarios.length;
  const correctDecisions = totalScenarios; // Each completed scenario = correct decision
  const totalFailures = Object.values(user.consecutiveFailures || {}).reduce((a, b) => a + b, 0);
  const consecutiveCorrect = Math.max(0, 5 - totalFailures);

  const trustScore = calculateTrustScore(totalScenarios, correctDecisions, consecutiveCorrect);
  const trustLevelData = calculateTrustLevel(trustScore);
  const features = TRUST_FEATURES[trustLevelData.level as TrustLevel];

  const levelIndex = TRUST_LEVELS.findIndex(l => l.level === trustLevelData.level);
  const nextLevel = TRUST_LEVELS[levelIndex + 1];
  const progressToNext = nextLevel
    ? ((trustScore - trustLevelData.minScore) / (nextLevel.maxScore - trustLevelData.minScore)) * 100
    : 100;

  return (
    <div className="card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
          <Shield size={18} className="text-[var(--color-accent)]" />
          Trust Meter
        </h3>
        <span
          className="badge font-medium"
          style={{ backgroundColor: `${getTrustColor(trustLevelData.level as TrustLevel)}20`, color: getTrustColor(trustLevelData.level as TrustLevel) }}
        >
          {trustLevelData.level.replace('_', ' ').toUpperCase()}
        </span>
      </div>

      {/* Score Display */}
      <div className="text-center py-3 bg-[var(--color-surface-elevated)] rounded-lg">
        <p className="text-4xl font-bold" style={{ color: getTrustColor(trustLevelData.level as TrustLevel) }}>
          {trustScore}
        </p>
        <p className="text-xs text-[var(--color-text-muted)] mt-1">Trust Score</p>
      </div>

      {/* Level Progress */}
      {nextLevel && (
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[var(--color-text-secondary)]">{trustLevelData.level.replace('_', ' ')}</span>
            <span className="text-[var(--color-text-muted)]">{nextLevel.level.replace('_', ' ')}</span>
          </div>
          <div className="h-2 bg-[var(--color-surface-elevated)] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progressToNext}%`,
                backgroundColor: getTrustColor(trustLevelData.level as TrustLevel),
              }}
            />
          </div>
          <p className="text-xs text-[var(--color-text-muted)] mt-1 text-right">
            {nextLevel.minScore - trustScore} points to next level
          </p>
        </div>
      )}

      {/* Description */}
      <p className="text-sm text-[var(--color-text-secondary)]">
        {getTrustDescription(trustLevelData.level as TrustLevel)}
      </p>

      {/* XP Multiplier */}
      <div className="flex items-center justify-between p-3 bg-[var(--color-surface-elevated)] rounded-lg">
        <div className="flex items-center gap-2">
          <TrendingUp size={16} className="text-[var(--color-accent)]" />
          <span className="text-sm text-[var(--color-text-secondary)]">XP Multiplier</span>
        </div>
        <span className="font-bold text-[var(--color-accent)]">
          {trustLevelData.multiplier}x
        </span>
      </div>

      {/* Unlocked Features */}
      <div>
        <h4 className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase mb-2">
          Unlocked Features
        </h4>
        <div className="space-y-1">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm">
              <CheckCircle size={14} className="text-[var(--color-success)]" />
              <span className="text-[var(--color-text-primary)]">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Level Tiers */}
      <div className="pt-3 border-t border-[var(--color-surface-elevated)]">
        <h4 className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase mb-2">
          Trust Levels
        </h4>
        <div className="flex flex-wrap gap-1">
          {TRUST_LEVELS.map((level) => (
            <div
              key={level.level}
              className={`px-2 py-1 rounded text-xs ${
                trustLevelData.level === level.level
                  ? 'bg-[var(--color-accent)] text-[var(--color-secondary)]'
                  : 'bg-[var(--color-surface)] text-[var(--color-text-muted)]'
              }`}
              style={
                trustLevelData.level === level.level
                  ? {}
                  : { backgroundColor: 'var(--color-surface)', color: level.color }
              }
            >
              {level.level.replace('_', ' ')}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
