export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  condition: (stats: AchievementStats) => boolean;
  category: 'progress' | 'streak' | 'drill' | 'legal' | 'special';
}

export interface AchievementStats {
  completedScenarios: number;
  totalScenarios: number;
  xpStreak: number;
  drillScore: number;
  correctAnswers: number;
  totalAnswers: number;
  rank: string;
  daysActive: number;
}

export const ACHIEVEMENTS: Achievement[] = [
  // Progress Achievements
  {
    id: 'first_steps',
    title: 'First Steps',
    description: 'Complete your first scenario',
    icon: '🎯',
    xpReward: 25,
    category: 'progress',
    condition: (stats) => stats.completedScenarios >= 1,
  },
  {
    id: 'getting_started',
    title: 'Getting Started',
    description: 'Complete 5 scenarios',
    icon: '📚',
    xpReward: 50,
    category: 'progress',
    condition: (stats) => stats.completedScenarios >= 5,
  },
  {
    id: 'dedicated_learner',
    title: 'Dedicated Learner',
    description: 'Complete 10 scenarios',
    icon: '📖',
    xpReward: 100,
    category: 'progress',
    condition: (stats) => stats.completedScenarios >= 10,
  },
  {
    id: 'scenario_master',
    title: 'Scenario Master',
    description: 'Complete all scenarios',
    icon: '🏆',
    xpReward: 500,
    category: 'progress',
    condition: (stats) => stats.completedScenarios >= stats.totalScenarios,
  },

  // Streak Achievements
  {
    id: 'streak_starter',
    title: 'Streak Starter',
    description: 'Maintain a 3-day XP streak',
    icon: '🔥',
    xpReward: 30,
    category: 'streak',
    condition: (stats) => stats.xpStreak >= 3,
  },
  {
    id: 'streak_ builder',
    title: 'Streak Builder',
    description: 'Maintain a 7-day XP streak',
    icon: '⚡',
    xpReward: 75,
    category: 'streak',
    condition: (stats) => stats.xpStreak >= 7,
  },
  {
    id: 'streak_champion',
    title: 'Streak Champion',
    description: 'Maintain a 30-day XP streak',
    icon: '💫',
    xpReward: 300,
    category: 'streak',
    condition: (stats) => stats.xpStreak >= 30,
  },

  // Drill Achievements
  {
    id: 'drill_rookie',
    title: 'Drill Rookie',
    description: 'Score 80% or higher in a drill session',
    icon: '💪',
    xpReward: 40,
    category: 'drill',
    condition: (stats) => stats.drillScore >= 80,
  },
  {
    id: 'drill_expert',
    title: 'Drill Expert',
    description: 'Score 100% in a drill session',
    icon: '🎖️',
    xpReward: 100,
    category: 'drill',
    condition: (stats) => stats.drillScore === 100,
  },
  {
    id: 'accuracy_ace',
    title: 'Accuracy Ace',
    description: 'Achieve 90% overall accuracy',
    icon: '🎯',
    xpReward: 150,
    category: 'drill',
    condition: (stats) => stats.totalAnswers > 0 && (stats.correctAnswers / stats.totalAnswers) >= 0.9,
  },

  // Legal Knowledge Achievements
  {
    id: 'legal_novice',
    title: 'Legal Novice',
    description: 'Complete your first legal scenario',
    icon: '⚖️',
    xpReward: 25,
    category: 'legal',
    condition: (stats) => stats.completedScenarios >= 1,
  },
  {
    id: 'legalScholar',
    title: 'Legal Scholar',
    description: 'Complete 5 legal scenarios',
    icon: '📜',
    xpReward: 75,
    category: 'legal',
    condition: (stats) => stats.completedScenarios >= 5,
  },
  {
    id: 'legal_expert',
    title: 'Legal Expert',
    description: 'Demonstrate deep legal knowledge',
    icon: '🏛️',
    xpReward: 200,
    category: 'legal',
    condition: (stats) => stats.completedScenarios >= 10,
  },

  // Rank Achievements
  {
    id: 'promoted_cpl',
    title: 'Promoted: Corporal',
    description: 'Reach Corporal rank (or Lieutenant for officers)',
    icon: '⭐',
    xpReward: 50,
    category: 'special',
    condition: (stats) => ['cpl', 'lt'].includes(stats.rank),
  },
  {
    id: 'promoted_sgt',
    title: 'Promoted: Sergeant',
    description: 'Reach Sergeant rank (or Captain for officers)',
    icon: '🌟',
    xpReward: 100,
    category: 'special',
    condition: (stats) => ['sgt', 'cpt'].includes(stats.rank),
  },
  {
    id: 'senior_rank',
    title: 'Senior Rank',
    description: 'Reach Staff Sergeant or above',
    icon: '🎖️',
    xpReward: 200,
    category: 'special',
    condition: (stats) => ['ssgt', 'wo2', 'wo1', 'asm', 'maj', 'ltc', 'col', 'brig', 'mg'].includes(stats.rank),
  },

  // Special Achievements
  {
    id: 'week_warrior',
    title: 'Week Warrior',
    description: 'Use the app for 7 days',
    icon: '📅',
    xpReward: 70,
    category: 'special',
    condition: (stats) => stats.daysActive >= 7,
  },
  {
    id: 'monthly_militant',
    title: 'Monthly Militant',
    description: 'Use the app for 30 days',
    icon: '🗓️',
    xpReward: 300,
    category: 'special',
    condition: (stats) => stats.daysActive >= 30,
  },
];

export function checkAchievements(
  unlockedIds: string[],
  stats: AchievementStats
): Achievement[] {
  return ACHIEVEMENTS.filter(
    (a) => !unlockedIds.includes(a.id) && a.condition(stats)
  );
}

import { scenarios } from './scenarios';

export function getAchievementStats(
  completedScenarios: string[],
  xpStreak: number,
  rank: string,
  lastLoginDate: string
): AchievementStats {
  return {
    completedScenarios: completedScenarios.length,
    totalScenarios: scenarios.length || 10,
    xpStreak,
    drillScore: 0, // Updated via drill sessions
    correctAnswers: 0, // Could track this
    totalAnswers: 0,
    rank,
    daysActive: calculateDaysActive(lastLoginDate),
  };
}

function calculateDaysActive(lastLoginDate: string): number {
  const firstDate = new Date(lastLoginDate);
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - firstDate.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
