// Progress Analytics - Learning statistics and recommendations

import { COURSES, getCourse } from './courses';
import { scenarios } from './scenarios';

export interface LearningStats {
  totalScenariosCompleted: number;
  totalDrillQuestions: number;
  totalDrillCorrect: number;
  overallAccuracy: number;
  averageScore: number;
  strongestCategory: string;
  weakestCategory: string;
  studyTimeMinutes: number;
  streakDays: number;
  rankProgress: number; // 0-100
  weakAreas: string[];
  recommendedActions: string[];
}

export interface CategoryStats {
  category: string;
  total: number;
  completed: number;
  correct: number;
  accuracy: number;
}

// Calculate accuracy
function calculateAccuracy(correct: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
}

// Get category stats for a course
export function getCategoryStats(completedScenarios: string[]): CategoryStats[] {
  const stats: Record<string, { total: number; completed: number; correct: number }> = {};

  // Initialize all categories
  COURSES.forEach(course => {
    course.scenarios.forEach(scenario => {
      if (!stats[scenario.category]) {
        stats[scenario.category] = { total: 0, completed: 0, correct: 0 };
      }
      stats[scenario.category].total++;
    });
  });

  // Count completed (we assume completed = correct for now since wrong answers can be retried)
  completedScenarios.forEach(scenarioId => {
    for (const course of COURSES) {
      const scenario = course.scenarios.find(s => s.id === scenarioId);
      if (scenario) {
        if (!stats[scenario.category]) {
          stats[scenario.category] = { total: 0, completed: 0, correct: 0 };
        }
        stats[scenario.category].completed++;
        stats[scenario.category].correct++;
      }
    }
  });

  return Object.entries(stats)
    .map(([category, data]) => ({
      category,
      total: data.total,
      completed: data.completed,
      correct: data.correct,
      accuracy: calculateAccuracy(data.correct, data.total),
    }))
    .filter(s => s.total > 0)
    .sort((a, b) => a.accuracy - b.accuracy);
}

// Identify weak areas (categories with < 70% accuracy or < 50% completed)
export function identifyWeakAreas(stats: CategoryStats[]): string[] {
  return stats
    .filter(s => s.accuracy < 70 || (s.completed < s.total * 0.5 && s.total > 2))
    .map(s => s.category);
}

// Get strongest category (highest accuracy with at least 50% completion)
export function getStrongestCategory(stats: CategoryStats[]): string {
  const qualified = stats.filter(s => s.completed >= s.total * 0.5);
  if (qualified.length === 0) return 'N/A';
  const strongest = qualified.reduce((best, current) =>
    current.accuracy > best.accuracy ? current : best
  );
  return strongest.category;
}

// Get weakest category
export function getWeakestCategory(stats: CategoryStats[]): string {
  const withCompletions = stats.filter(s => s.completed > 0);
  if (withCompletions.length === 0) return 'N/A';
  const weakest = withCompletions.reduce((worst, current) =>
    current.accuracy < worst.accuracy ? current : worst
  );
  return weakest.category;
}

// Generate learning recommendations
export function getRecommendations(
  stats: CategoryStats[],
  completedScenarios: number,
  totalScenarios: number,
  xpStreak: number
): string[] {
  const recommendations: string[] = [];
  const weakAreas = identifyWeakAreas(stats);
  const completionPercent = (completedScenarios / totalScenarios) * 100;

  // Completion-based recommendations
  if (completionPercent < 25) {
    recommendations.push('Start by completing more scenarios to understand the fundamentals.');
  } else if (completionPercent < 50) {
    recommendations.push('You\'re making progress! Focus on completing more scenarios across different categories.');
  } else if (completionPercent < 75) {
    recommendations.push('Great progress! Time to strengthen your weak areas.');
  } else {
    recommendations.push('Excellent completion rate! Focus on mastery of remaining topics.');
  }

  // Weak areas recommendations
  if (weakAreas.length > 0) {
    recommendations.push(`Focus on: ${weakAreas.slice(0, 2).join(', ')}`);
  }

  // Streak-based recommendations
  if (xpStreak < 3 && xpStreak > 0) {
    recommendations.push('Build your daily streak for bonus XP!');
  } else if (xpStreak >= 7) {
    recommendations.push('Your streak is impressive! Keep it up!');
  }

  // Accuracy-based recommendations
  const overallAccuracy = stats.length > 0
    ? stats.reduce((sum, s) => sum + s.accuracy, 0) / stats.length
    : 0;

  if (overallAccuracy < 60) {
    recommendations.push('Review the legal text after each scenario to improve understanding.');
  } else if (overallAccuracy >= 80) {
    recommendations.push('Your accuracy is excellent! Try harder scenarios for more challenge.');
  }

  return recommendations.slice(0, 3);
}

// Calculate estimated study time from scenarios completed
function estimateStudyTime(scenariosCompleted: number): number {
  // Assume average 5 minutes per scenario (reading + answering + review)
  return scenariosCompleted * 5;
}

// Main function to generate full learning stats
export function generateLearningStats(
  completedScenarios: string[],
  drillCorrect: number,
  drillTotal: number,
  xpStreak: number,
  currentRankProgress: number
): LearningStats {
  const totalScenarios = COURSES.reduce((sum, c) => sum + c.scenarios.length, 0);
  const categoryStats = getCategoryStats(completedScenarios);
  const weakAreas = identifyWeakAreas(categoryStats);
  const recommendations = getRecommendations(categoryStats, completedScenarios.length, totalScenarios, xpStreak);

  return {
    totalScenariosCompleted: completedScenarios.length,
    totalDrillQuestions: drillTotal,
    totalDrillCorrect: drillCorrect,
    overallAccuracy: calculateAccuracy(drillCorrect, drillTotal),
    averageScore: drillTotal > 0 ? calculateAccuracy(drillCorrect, drillTotal) : 0,
    strongestCategory: getStrongestCategory(categoryStats),
    weakestCategory: getWeakestCategory(categoryStats),
    studyTimeMinutes: estimateStudyTime(completedScenarios.length),
    streakDays: xpStreak,
    rankProgress: currentRankProgress,
    weakAreas,
    recommendedActions: recommendations,
  };
}

// Format time in human readable format
export function formatStudyTime(minutes: number): string {
  if (minutes < 60) return `${minutes} minutes`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours < 24) return `${hours}h ${mins}m`;
  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;
  return `${days}d ${remainingHours}h`;
}
