// Buddy Challenge System

const CHALLENGE_KEY = 'zambia-defence-buddy-challenges';

export interface BuddyChallenge {
  id: string;
  challengerId: string;
  challengerName: string;
  challengedId: string;
  challengedName: string;
  challengerScore: number | null; // null = not yet taken
  challengedScore: number | null;
  status: 'pending' | 'completed' | 'declined' | 'expired';
  winnerId: string | null;
  createdAt: string;
  expiresAt: string; // 7 days from creation
  drillCategory: string;
}

export interface ChallengeQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  category: string;
}

// Get all challenges
export function getAllChallenges(): BuddyChallenge[] {
  try {
    const stored = localStorage.getItem(CHALLENGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {}
  return [];
}

// Save challenges
function saveChallenges(challenges: BuddyChallenge[]): void {
  localStorage.setItem(CHALLENGE_KEY, JSON.stringify(challenges));
}

// Create a new challenge
export function createChallenge(
  challengerId: string,
  challengerName: string,
  challengedId: string,
  challengedName: string,
  drillCategory: string = 'All'
): BuddyChallenge {
  const challenges = getAllChallenges();

  const newChallenge: BuddyChallenge = {
    id: `challenge-${Date.now()}`,
    challengerId,
    challengerName,
    challengedId,
    challengedName,
    challengerScore: null,
    challengedScore: null,
    status: 'pending',
    winnerId: null,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
    drillCategory,
  };

  challenges.unshift(newChallenge);
  saveChallenges(challenges);

  return newChallenge;
}

// Accept/decline a challenge
export function respondToChallenge(
  challengeId: string,
  userId: string,
  action: 'accept' | 'decline'
): { success: boolean; error?: string } {
  const challenges = getAllChallenges();
  const challenge = challenges.find(c => c.id === challengeId);

  if (!challenge) {
    return { success: false, error: 'Challenge not found' };
  }

  if (challenge.challengedId !== userId) {
    return { success: false, error: 'Not your challenge' };
  }

  if (action === 'decline') {
    challenge.status = 'declined';
  }

  saveChallenges(challenges);
  return { success: true };
}

// Submit score for a challenge
export function submitChallengeScore(
  challengeId: string,
  userId: string,
  score: number
): { success: boolean; challenge?: BuddyChallenge; error?: string } {
  const challenges = getAllChallenges();
  const challenge = challenges.find(c => c.id === challengeId);

  if (!challenge) {
    return { success: false, error: 'Challenge not found' };
  }

  if (challenge.status === 'declined' || challenge.status === 'expired') {
    return { success: false, error: 'Challenge is no longer active' };
  }

  // Check if expired
  if (new Date(challenge.expiresAt) < new Date()) {
    challenge.status = 'expired';
    saveChallenges(challenges);
    return { success: false, error: 'Challenge has expired' };
  }

  // Update score based on who submitted
  if (challenge.challengerId === userId) {
    challenge.challengerScore = score;
  } else if (challenge.challengedId === userId) {
    challenge.challengedScore = score;
  } else {
    return { success: false, error: 'Not part of this challenge' };
  }

  // Check if both have submitted
  if (challenge.challengerScore !== null && challenge.challengedScore !== null) {
    challenge.status = 'completed';
    // Determine winner
    if (challenge.challengerScore > challenge.challengedScore) {
      challenge.winnerId = challenge.challengerId;
    } else if (challenge.challengedScore > challenge.challengerScore) {
      challenge.winnerId = challenge.challengedId;
    } else {
      // Tie - challenger wins tiebreaker (or could be random)
      challenge.winnerId = challenge.challengerId;
    }
  }

  saveChallenges(challenges);
  return { success: true, challenge };
}

// Get challenges for a user
export function getUserChallenges(userId: string): {
  sent: BuddyChallenge[];
  received: BuddyChallenge[];
  completed: BuddyChallenge[];
} {
  const challenges = getAllChallenges();

  return {
    sent: challenges.filter(c => c.challengerId === userId && c.status === 'pending'),
    received: challenges.filter(c => c.challengedId === userId && c.status === 'pending'),
    completed: challenges.filter(c =>
      (c.challengerId === userId || c.challengedId === userId) &&
      c.status === 'completed'
    ),
  };
}

// Get pending challenge count
export function getPendingChallengeCount(userId: string): number {
  const challenges = getAllChallenges();
  return challenges.filter(
    c => (c.challengerId === userId || c.challengedId === userId) &&
    c.status === 'pending'
  ).length;
}

// Generate random challenge questions (simplified - would use real drill questions)
export function generateChallengeQuestions(count: number = 10): ChallengeQuestion[] {
  // This would use actual drill questions in production
  // For now, generate placeholder structure
  return Array.from({ length: count }, (_, i) => ({
    id: `q-${i}`,
    question: `Challenge Question ${i + 1}`,
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctIndex: Math.floor(Math.random() * 4),
    category: 'General',
  }));
}

// Clear expired challenges
export function clearExpiredChallenges(): void {
  const challenges = getAllChallenges();
  const now = new Date();

  const active = challenges.filter(c => {
    if (c.status !== 'pending') return true;
    return new Date(c.expiresAt) > now;
  });

  if (active.length !== challenges.length) {
    saveChallenges(active);
  }
}
