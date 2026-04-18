import { scenarios } from './scenarios';
import { TRAINING_LEVELS } from './trainingLevels';

const UNIT_ANALYTICS_KEY = 'zambia-defence-unit-analytics';

export interface UserUnitStats {
  userId: string;
  userName: string;
  serviceNumber: string;
  unit: string;
  rank: string;
  xpTotal: number;
  completedScenarios: number;
  totalScenarios: number;
  lastActiveDate: string;
}

export interface UnitStats {
  unitName: string;
  totalSoldiers: number;
  activeToday: number;
  completionRate: number;
  averageXP: number;
  topPerformers: UserUnitStats[];
  weakestCategories: { category: string; rate: number }[];
  lastUpdated: string;
}

export interface UnitLeaderboardEntry {
  rank: number;
  unitName: string;
  totalMembers: number;
  activeToday: number;
  completionRate: number;
  averageXP: number;
}

// Get all stored unit stats
export function getAllUnitStats(): UserUnitStats[] {
  try {
    const stored = localStorage.getItem(UNIT_ANALYTICS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {}
  return [];
}

// Save user stats to unit analytics
export function saveUserUnitStats(stats: UserUnitStats): void {
  const allStats = getAllUnitStats();
  const index = allStats.findIndex(s => s.userId === stats.userId);

  if (index >= 0) {
    allStats[index] = stats;
  } else {
    allStats.push(stats);
  }

  localStorage.setItem(UNIT_ANALYTICS_KEY, JSON.stringify(allStats));
}

// Record current user as active in their unit
export function recordUnitActivity(
  userId: string,
  userName: string,
  serviceNumber: string,
  unit: string,
  rank: string,
  xpTotal: number,
  completedScenarios: string[]
): void {
  const stats: UserUnitStats = {
    userId,
    userName,
    serviceNumber,
    unit,
    rank,
    xpTotal,
    completedScenarios: completedScenarios.length,
    totalScenarios: scenarios.length,
    lastActiveDate: new Date().toISOString(),
  };
  saveUserUnitStats(stats);
}

// Get unit leaderboard (aggregate stats by unit)
export function getUnitLeaderboard(): UnitLeaderboardEntry[] {
  const allStats = getAllUnitStats();

  // Group by unit
  const unitMap = new Map<string, UserUnitStats[]>();

  allStats.forEach(stat => {
    const existing = unitMap.get(stat.unit) || [];
    existing.push(stat);
    unitMap.set(stat.unit, existing);
  });

  // Convert to leaderboard entries
  const entries: UnitLeaderboardEntry[] = [];

  unitMap.forEach((members, unitName) => {
    const today = new Date().toISOString().split('T')[0];
    const activeToday = members.filter(m => m.lastActiveDate.startsWith(today)).length;

    const totalCompleted = members.reduce((sum, m) => sum + m.completedScenarios, 0);
    const totalPossible = members.reduce((sum, m) => sum + m.totalScenarios, 0);
    const completionRate = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0;

    const averageXP = Math.round(members.reduce((sum, m) => sum + m.xpTotal, 0) / members.length);

    entries.push({
      rank: 0, // Will be sorted
      unitName,
      totalMembers: members.length,
      activeToday,
      completionRate,
      averageXP,
    });
  });

  // Sort by completion rate, then by average XP
  entries.sort((a, b) => {
    if (b.completionRate !== a.completionRate) {
      return b.completionRate - a.completionRate;
    }
    return b.averageXP - a.averageXP;
  });

  // Assign ranks
  entries.forEach((entry, index) => {
    entry.rank = index + 1;
  });

  return entries;
}

// Get detailed stats for a specific unit
export function getUnitStats(unitName: string): UnitStats | null {
  const allStats = getAllUnitStats();
  const members = allStats.filter(s => s.unit === unitName);

  if (members.length === 0) return null;

  const today = new Date().toISOString().split('T')[0];
  const activeToday = members.filter(m => m.lastActiveDate.startsWith(today)).length;

  const totalCompleted = members.reduce((sum, m) => sum + m.completedScenarios, 0);
  const totalPossible = members.reduce((sum, m) => sum + m.totalScenarios, 0);
  const completionRate = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0;

  const averageXP = Math.round(members.reduce((sum, m) => sum + m.xpTotal, 0) / members.length);

  // Get top 5 performers
  const topPerformers = [...members]
    .sort((a, b) => b.xpTotal - a.xpTotal)
    .slice(0, 5);

  // Calculate weakest categories
  const categoryStats: Record<string, { completed: number; total: number }> = {};

  members.forEach(member => {
    scenarios.forEach(scenario => {
      if (!categoryStats[scenario.category]) {
        categoryStats[scenario.category] = { completed: 0, total: 0 };
      }
      categoryStats[scenario.category].total++;
      if (member.completedScenarios > 0 && member.completedScenarios >= scenarios.filter(s => s.category === scenario.category && scenarios.indexOf(s) < scenarios.indexOf(scenario)).length + 1) {
        categoryStats[scenario.category].completed++;
      }
    });
  });

  const weakestCategories = Object.entries(categoryStats)
    .map(([category, stats]) => ({
      category,
      rate: stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0,
    }))
    .filter(c => c.rate < 80)
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 3);

  return {
    unitName,
    totalSoldiers: members.length,
    activeToday,
    completionRate,
    averageXP,
    topPerformers,
    weakestCategories,
    lastUpdated: new Date().toISOString(),
  };
}

// Get user's unit name from their unit field
export function getUserUnit(unit: string): string {
  // Normalize unit names
  if (!unit || unit === 'ZDF Unit') {
    return 'Unassigned';
  }
  return unit;
}

// Export unit data for PDF
export function exportUnitDataForPDF(unitName: string): {
  unitName: string;
  generatedAt: string;
  summary: UnitStats | null;
  leaderboard: UnitLeaderboardEntry[];
} {
  return {
    unitName,
    generatedAt: new Date().toLocaleString('en-ZM'),
    summary: getUnitStats(unitName),
    leaderboard: getUnitLeaderboard(),
  };
}
