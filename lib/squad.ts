// Squad System Types and Utilities

export interface SquadMember {
  id: string;
  name: string;
  rank: string;
  rankAbbr: string;
  role: 'soldier' | 'nco' | 'officer';
  personality: 'eager' | 'cautious' | 'rebellious' | 'steady';
  xp: number;
  completedScenarios: number;
  lastActive: string;
  trustLevel: 'unreliable' | 'developing' | 'reliable' | 'trusted' | 'exemplary';
  trustScore: number; // 0-100
  performance: number; // 0-100
  strengths: string[];
  weaknesses: string[];
  specialties: string[];
  mentorNotes: string;
}

export interface SquadEvent {
  id: string;
  memberId: string;
  type: 'scenario_completed' | 'scenario_failed' | 'counseling' | 'promotion' | 'discipline' | 'achievement';
  scenarioId?: string;
  scenarioTitle?: string;
  outcome: string;
  trustChange: number;
  performanceChange: number;
  xpChange: number;
  timestamp: string;
}

export interface CounselingSession {
  id: string;
  memberId: string;
  topic: string;
  notes: string;
  adviceGiven: string;
  effectiveness: 'high' | 'medium' | 'low';
  trustImpact: number;
  timestamp: string;
}

// Generate default squad based on user role
export function generateDefaultSquad(role: 'officer' | 'soldier', userRank: string): SquadMember[] {
  if (role === 'officer') {
    return [
      {
        id: 'squad-1',
        name: 'PTE Chanda',
        rank: 'pte',
        rankAbbr: 'PTE',
        role: 'soldier',
        personality: 'eager',
        xp: 320,
        completedScenarios: 3,
        lastActive: new Date().toISOString(),
        trustLevel: 'developing',
        trustScore: 45,
        performance: 55,
        strengths: ['Quick learner', 'Follows orders'],
        weaknesses: ['Lacks experience', 'Gets nervous'],
        specialties: ['Drill'],
        mentorNotes: 'Shows promise but needs guidance.',
      },
      {
        id: 'squad-2',
        name: 'LCpl Mwila',
        rank: 'lcpl',
        rankAbbr: 'LCPL',
        role: 'soldier',
        personality: 'steady',
        xp: 780,
        completedScenarios: 7,
        lastActive: new Date(Date.now() - 3600000).toISOString(),
        trustLevel: 'reliable',
        trustScore: 68,
        performance: 72,
        strengths: ['Consistent', 'Good judgment'],
        weaknesses: ['Overly cautious'],
        specialties: ['Fieldcraft'],
        mentorNotes: 'Solid performer. Can be trusted with tasks.',
      },
      {
        id: 'squad-3',
        name: 'Cpl Phiri',
        rank: 'cpl',
        rankAbbr: 'CPL',
        role: 'nco',
        personality: 'cautious',
        xp: 1450,
        completedScenarios: 12,
        lastActive: new Date(Date.now() - 7200000).toISOString(),
        trustLevel: 'trusted',
        trustScore: 82,
        performance: 85,
        strengths: ['Leadership potential', 'Disciplined'],
        weaknesses: ['Reluctant to take initiative'],
        specialties: ['Administration'],
        mentorNotes: 'Ready for more responsibility.',
      },
      {
        id: 'squad-4',
        name: 'Sgt Banda',
        rank: 'sgt',
        rankAbbr: 'SGT',
        role: 'nco',
        personality: 'rebellious',
        xp: 2100,
        completedScenarios: 18,
        lastActive: new Date(Date.now() - 86400000).toISOString(),
        trustLevel: 'developing',
        trustScore: 38,
        performance: 62,
        strengths: ['Experienced', 'Respected by peers'],
        weaknesses: ['Questions authority', 'Poor attitude'],
        specialties: ['Combat'],
        mentorNotes: 'Needs attitude adjustment. High potential if mentored properly.',
      },
    ];
  }

  // For soldiers, show their Platoon Commander
  return [
    {
      id: 'platoon-cdr',
      name: 'Lt General Kasoma',
      rank: 'ltc',
      rankAbbr: 'LTC',
      role: 'officer',
      personality: 'steady',
      xp: 15000,
      completedScenarios: 45,
      lastActive: new Date(Date.now() - 1800000).toISOString(),
      trustLevel: 'trusted',
      trustScore: 75,
      performance: 88,
      strengths: ['Fair', 'Experienced', 'Strategic thinker'],
      weaknesses: ['Strict', 'Demanding'],
      specialties: ['Command', 'Operations'],
      mentorNotes: 'Your Platoon Commander. Building good report.',
    },
  ];
}

// Get personality description
export function getPersonalityDescription(personality: SquadMember['personality']): string {
  switch (personality) {
    case 'eager':
      return 'Eager to learn and prove themselves. Takes initiative but may act without thinking.';
    case 'cautious':
      return 'Careful and deliberate. Good judgment but may hesitate in urgent situations.';
    case 'rebellious':
      return 'Questions authority and procedures. Challenging but capable of independent thought.';
    case 'steady':
      return 'Consistent and reliable. Follows orders well but may lack initiative.';
  }
}

// Calculate trust level from score
export function getTrustLevelFromScore(score: number): SquadMember['trustLevel'] {
  if (score >= 90) return 'exemplary';
  if (score >= 75) return 'trusted';
  if (score >= 55) return 'reliable';
  if (score >= 35) return 'developing';
  return 'unreliable';
}

// Update member after scenario completion
export function updateMemberAfterScenario(
  member: SquadMember,
  isCorrect: boolean,
  scenarioDifficulty: 'easy' | 'medium' | 'hard'
): { member: SquadMember; event: SquadEvent } {
  const difficultyBonus = scenarioDifficulty === 'hard' ? 15 : scenarioDifficulty === 'medium' ? 10 : 5;
  const baseChange = isCorrect ? difficultyBonus : -difficultyBonus;

  const trustChange = isCorrect ? Math.round(baseChange * 0.8) : Math.round(baseChange * 1.2);
  const performanceChange = isCorrect ? Math.round(baseChange * 0.6) : Math.round(baseChange * 0.4);
  const xpChange = isCorrect ? 50 + difficultyBonus * 2 : 0;

  const newTrustScore = Math.max(0, Math.min(100, member.trustScore + trustChange));
  const newPerformance = Math.max(0, Math.min(100, member.performance + performanceChange));

  const event: SquadEvent = {
    id: `event-${Date.now()}`,
    memberId: member.id,
    type: isCorrect ? 'scenario_completed' : 'scenario_failed',
    outcome: isCorrect
      ? `Successfully completed a ${scenarioDifficulty} scenario.`
      : `Failed a ${scenarioDifficulty} scenario.`,
    trustChange,
    performanceChange,
    xpChange,
    timestamp: new Date().toISOString(),
  };

  return {
    member: {
      ...member,
      trustScore: newTrustScore,
      trustLevel: getTrustLevelFromScore(newTrustScore),
      performance: newPerformance,
      xp: member.xp + xpChange,
      completedScenarios: member.completedScenarios + (isCorrect ? 1 : 0),
      lastActive: new Date().toISOString(),
    },
    event,
  };
}

// Counseling effectiveness
export function conductCounseling(
  member: SquadMember,
  topic: string,
  effectiveness: CounselingSession['effectiveness']
): { member: SquadMember; event: SquadEvent } {
  const effectivenessMultipliers = { high: 15, medium: 8, low: 3 };
  const trustGain = effectivenessMultipliers[effectiveness];

  const newTrustScore = Math.max(0, Math.min(100, member.trustScore + trustGain));

  const event: SquadEvent = {
    id: `event-${Date.now()}`,
    memberId: member.id,
    type: 'counseling',
    outcome: `Counseling session on "${topic}" - ${effectiveness} effectiveness.`,
    trustChange: trustGain,
    performanceChange: Math.round(trustGain * 0.3),
    xpChange: 0,
    timestamp: new Date().toISOString(),
  };

  return {
    member: {
      ...member,
      trustScore: newTrustScore,
      trustLevel: getTrustLevelFromScore(newTrustScore),
      lastActive: new Date().toISOString(),
    },
    event,
  };
}

// Save squad to localStorage
export function saveSquad(members: SquadMember[]): void {
  localStorage.setItem('squad-members', JSON.stringify(members));
}

// Load squad from localStorage
export function loadSquad(): SquadMember[] | null {
  const stored = localStorage.getItem('squad-members');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  }
  return null;
}

// Save squad events
export function saveSquadEvents(events: SquadEvent[]): void {
  localStorage.setItem('squad-events', JSON.stringify(events));
}

// Load squad events
export function loadSquadEvents(): SquadEvent[] {
  const stored = localStorage.getItem('squad-events');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }
  return [];
}

// Get events for a specific member
export function getMemberEvents(memberId: string): SquadEvent[] {
  const events = loadSquadEvents();
  return events
    .filter(e => e.memberId === memberId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

// Calculate leadership score (average of squad performance)
export function calculateLeadershipScore(members: SquadMember[]): number {
  if (members.length === 0) return 0;
  const total = members.reduce((sum, m) => sum + m.performance, 0);
  return Math.round(total / members.length);
}
