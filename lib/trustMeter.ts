export type TrustLevel = 'unreliable' | 'developing' | 'reliable' | 'trusted' | 'exemplary';

export interface TrustMeterData {
  level: TrustLevel;
  score: number; // 0-100
  totalDecisions: number;
  correctDecisions: number;
  streakBonus: number; // Current multiplier
  unlockedFeatures: string[];
}

export const TRUST_LEVELS: { level: TrustLevel; minScore: number; maxScore: number; multiplier: number; color: string }[] = [
  { level: 'unreliable', minScore: 0, maxScore: 20, multiplier: 0.8, color: 'var(--color-error)' },
  { level: 'developing', minScore: 21, maxScore: 40, multiplier: 0.9, color: 'var(--color-warning)' },
  { level: 'reliable', minScore: 41, maxScore: 60, multiplier: 1.0, color: 'var(--color-primary)' },
  { level: 'trusted', minScore: 61, maxScore: 80, multiplier: 1.1, color: 'var(--color-success)' },
  { level: 'exemplary', minScore: 81, maxScore: 100, multiplier: 1.25, color: 'var(--color-accent)' },
];

export const TRUST_FEATURES: Record<TrustLevel, string[]> = {
  unreliable: ['Basic scenario access'],
  developing: ['Basic scenario access', 'Drill mode'],
  reliable: ['Basic scenario access', 'Drill mode', 'Legal Advisor'],
  trusted: ['All scenarios', 'Drill mode', 'Legal Advisor', 'Decision Tree'],
  exemplary: ['All features', 'Priority support', 'Leadership scenarios'],
};

export function calculateTrustLevel(score: number): typeof TRUST_LEVELS[0] {
  return TRUST_LEVELS.find(l => score >= l.minScore && score <= l.maxScore) || TRUST_LEVELS[0];
}

export function calculateTrustScore(
  totalDecisions: number,
  correctDecisions: number,
  consecutiveCorrect: number
): number {
  if (totalDecisions === 0) return 50; // Default middle score

  const accuracy = correctDecisions / totalDecisions;
  const consistencyBonus = Math.min(consecutiveCorrect * 2, 10); // Max 10 bonus points
  const recencyBonus = consecutiveCorrect > 5 ? 5 : 0; // Extra bonus for recent good performance

  // Weighted calculation
  const baseScore = accuracy * 70; // 70% weight on accuracy
  const consistencyScore = Math.min(consistencyBonus + recencyBonus, 20); // 20% max
  const stabilityScore = totalDecisions >= 10 ? 10 : totalDecisions / 10 * 10; // 10% for stability

  return Math.min(100, Math.round(baseScore + consistencyScore + stabilityScore));
}

export function getTrustDescription(level: TrustLevel): string {
  switch (level) {
    case 'unreliable':
      return 'Your decision-making needs significant improvement. Focus on learning the Defence Act thoroughly.';
    case 'developing':
      return 'You are building your knowledge base. Continue practicing to improve your decision accuracy.';
    case 'reliable':
      return 'You demonstrate solid understanding of military protocols. Keep up the good work!';
    case 'trusted':
      return 'Senior officers trust your judgment. You have access to advanced scenarios.';
    case 'exemplary':
      return 'You are an exemplary soldier whose decisions reflect the highest standards of the Defence Act.';
  }
}

export function getTrustColor(level: TrustLevel): string {
  const levelData = TRUST_LEVELS.find(l => l.level === level);
  return levelData?.color || 'var(--color-text-muted)';
}

export function applyTrustMultiplier(baseXP: number, trustLevel: TrustLevel): number {
  const levelData = TRUST_LEVELS.find(l => l.level === trustLevel);
  return Math.round(baseXP * (levelData?.multiplier || 1));
}
