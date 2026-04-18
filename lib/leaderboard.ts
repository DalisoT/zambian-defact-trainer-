import { supabase } from './supabase';

const LEADERBOARD_KEY = 'zambia-defence-leaderboard';

export interface DrillScore {
  id: string;
  userId: string;
  userName: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  category: string;
  completedAt: string;
}

export interface LocalLeaderboard {
  scores: DrillScore[];
  lastUpdated: string;
}

// Get local leaderboard
export function getLocalLeaderboard(): DrillScore[] {
  try {
    const stored = localStorage.getItem(LEADERBOARD_KEY);
    if (stored) {
      const parsed: LocalLeaderboard = JSON.parse(stored);
      return parsed.scores || [];
    }
  } catch {
    // Ignore errors
  }
  return [];
}

// Save drill score to local leaderboard
export function saveDrillScore(
  userId: string,
  userName: string,
  score: number,
  totalQuestions: number,
  category: string
): DrillScore {
  const newScore: DrillScore = {
    id: `${userId}-${Date.now()}`,
    userId,
    userName,
    score,
    totalQuestions,
    percentage: Math.round((score / totalQuestions) * 100),
    category,
    completedAt: new Date().toISOString(),
  };

  const scores = getLocalLeaderboard();
  scores.unshift(newScore);

  // Keep top 100 scores
  const topScores = scores
    .sort((a, b) => b.percentage - a.percentage || b.score - a.score)
    .slice(0, 100);

  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify({
    scores: topScores,
    lastUpdated: new Date().toISOString(),
  }));

  return newScore;
}

// Get top scores by category
export function getTopScoresByCategory(category: string, limit = 10): DrillScore[] {
  const scores = getLocalLeaderboard();
  if (category === 'All') {
    return scores.slice(0, limit);
  }
  return scores
    .filter(s => s.category === category)
    .slice(0, limit);
}

// Get user's best score
export function getUserBestScore(userId: string): DrillScore | null {
  const scores = getLocalLeaderboard();
  const userScores = scores.filter(s => s.userId === userId);
  if (userScores.length === 0) return null;
  return userScores.sort((a, b) => b.percentage - a.percentage)[0];
}

// Get user's rank
export function getUserRank(userId: string): number {
  const scores = getLocalLeaderboard();
  const index = scores.findIndex(s => s.userId === userId);
  return index >= 0 ? index + 1 : 0;
}

// Clear leaderboard (for testing)
export function clearLeaderboard(): void {
  localStorage.removeItem(LEADERBOARD_KEY);
}

// Cloud sync functions (when Supabase is ready)
export async function syncLeaderboardToCloud(userId: string): Promise<boolean> {
  try {
    const localScores = getLocalLeaderboard();
    const userScores = localScores.filter(s => s.userId === userId);

    if (userScores.length === 0) return true;

    const { error } = await supabase
      .from('drill_leaderboard')
      .upsert(userScores.map(s => ({
        user_id: s.userId,
        user_name: s.userName,
        score: s.score,
        total_questions: s.totalQuestions,
        percentage: s.percentage,
        category: s.category,
        completed_at: s.completedAt,
      })));

    return !error;
  } catch {
    return false;
  }
}

export async function fetchCloudLeaderboard(category = 'All', limit = 50): Promise<DrillScore[]> {
  try {
    let query = supabase
      .from('drill_leaderboard')
      .select('*')
      .order('percentage', { ascending: false })
      .order('score', { ascending: false })
      .limit(limit);

    if (category !== 'All') {
      query = query.eq('category', category);
    }

    const { data, error } = await query;

    if (error || !data) return [];

    return data.map(row => ({
      id: row.id,
      userId: row.user_id,
      userName: row.user_name,
      score: row.score,
      totalQuestions: row.total_questions,
      percentage: row.percentage,
      category: row.category,
      completedAt: row.completed_at,
    }));
  } catch {
    return [];
  }
}
