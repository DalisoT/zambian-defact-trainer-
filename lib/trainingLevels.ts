// Training Level System
// Replaces rank-based progression with competency-based training levels

export type TrainingLevel = 'recruit' | 'trained' | 'qualified' | 'specialist' | 'expert' | 'master';

export interface TrainingLevelData {
  id: TrainingLevel;
  name: string;
  abbr: string;
  description: string;
  xpRequired: number;
  icon: string;
  color: string;
}

export const TRAINING_LEVELS: TrainingLevelData[] = [
  {
    id: 'recruit',
    name: 'Recruit',
    abbr: 'REC',
    description: 'Just starting your military legal training journey.',
    xpRequired: 0,
    icon: '🎖️',
    color: '#6B7280', // Gray
  },
  {
    id: 'trained',
    name: 'Trained',
    abbr: 'TRN',
    description: 'Completed basic military legal training modules.',
    xpRequired: 500,
    icon: '🎗️',
    color: '#3B82F6', // Blue
  },
  {
    id: 'qualified',
    name: 'Qualified',
    abbr: 'QLF',
    description: 'Demonstrated proficiency in core military law topics.',
    xpRequired: 1500,
    icon: '📜',
    color: '#8B5CF6', // Purple
  },
  {
    id: 'specialist',
    name: 'Specialist',
    abbr: 'SPC',
    description: 'Advanced knowledge in multiple military legal areas.',
    xpRequired: 3500,
    icon: '💎',
    color: '#EC4899', // Pink
  },
  {
    id: 'expert',
    name: 'Expert',
    abbr: 'EXP',
    description: 'Expert-level understanding of military law and protocols.',
    xpRequired: 6000,
    icon: '🌟',
    color: '#F59E0B', // Amber
  },
  {
    id: 'master',
    name: 'Master',
    abbr: 'MST',
    description: 'Mastered all aspects of military legal training.',
    xpRequired: 10000,
    icon: '👑',
    color: '#EF4444', // Red
  },
];

// Get level from XP
export function getLevelFromXP(xp: number): TrainingLevelData {
  let currentLevel = TRAINING_LEVELS[0];

  for (const level of TRAINING_LEVELS) {
    if (xp >= level.xpRequired) {
      currentLevel = level;
    } else {
      break;
    }
  }

  return currentLevel;
}

// Get next level
export function getNextLevel(currentLevel: TrainingLevel): TrainingLevelData | null {
  const currentIndex = TRAINING_LEVELS.findIndex(l => l.id === currentLevel);
  if (currentIndex < TRAINING_LEVELS.length - 1) {
    return TRAINING_LEVELS[currentIndex + 1];
  }
  return null;
}

// Calculate XP needed for next level
export function getXPToNextLevel(xp: number): number {
  const currentLevel = getLevelFromXP(xp);
  const nextLevel = getNextLevel(currentLevel.id);

  if (!nextLevel) return 0;

  return nextLevel.xpRequired - xp;
}

// Calculate progress to next level (0-100)
export function getProgressToNextLevel(xp: number): number {
  const currentLevel = getLevelFromXP(xp);
  const nextLevel = getNextLevel(currentLevel.id);

  if (!nextLevel) return 100;

  const xpInCurrentLevel = xp - currentLevel.xpRequired;
  const xpNeededForNextLevel = nextLevel.xpRequired - currentLevel.xpRequired;

  return Math.round((xpInCurrentLevel / xpNeededForNextLevel) * 100);
}

// Check if XP qualifies for a level up
export function checkLevelUp(currentXP: number, newXP: number): TrainingLevelData | null {
  const currentLevel = getLevelFromXP(currentXP);
  const newLevel = getLevelFromXP(newXP);

  if (newLevel.id !== currentLevel.id) {
    return newLevel;
  }

  return null;
}

// Military rank display names (for verified rank display)
export const ENLISTED_RANKS: Record<string, { name: string; abbr: string }> = {
  'pte': { name: 'Private', abbr: 'PTE' },
  'lcpl': { name: 'Lance Corporal', abbr: 'LCPL' },
  'cpl': { name: 'Corporal', abbr: 'CPL' },
  'sgt': { name: 'Sergeant', abbr: 'SGT' },
  'ssgt': { name: 'Staff Sergeant', abbr: 'SSGT' },
  'wo2': { name: 'Warrant Officer Class II', abbr: 'WOII' },
  'wo1': { name: 'Warrant Officer Class I', abbr: 'WOI' },
  'asm': { name: 'Army Sergeant Major', abbr: 'ASM' },
  'sgm': { name: 'Sergeant Major', abbr: 'SGM' },
  'sma': { name: 'Senior Major', abbr: 'SMA' },
  'csm': { name: 'Command Sergeant Major', abbr: 'CSM' },
};

export const OFFICER_RANKS: Record<string, { name: string; abbr: string }> = {
  '2lt': { name: 'Second Lieutenant', abbr: '2LT' },
  'lt': { name: 'Lieutenant', abbr: 'LT' },
  'cpt': { name: 'Captain', abbr: 'CPT' },
  'maj': { name: 'Major', abbr: 'MAJ' },
  'ltc': { name: 'Lieutenant Colonel', abbr: 'LTC' },
  'col': { name: 'Colonel', abbr: 'COL' },
  'brig': { name: 'Brigadier', abbr: 'BRIG' },
  'mg': { name: 'Major General', abbr: 'MGEN' },
  'ltgen': { name: 'Lieutenant General', abbr: 'LTGEN' },
  'gen': { name: 'General', abbr: 'GEN' },
};

// Get display name for rank
export function getRankDisplayName(
  rank: string | null,
  isOfficer: boolean
): { name: string; abbr: string } | null {
  if (!rank) return null;

  const ranks = isOfficer ? OFFICER_RANKS : ENLISTED_RANKS;
  return ranks[rank] || null;
}

// Format user display for profile
export interface UserDisplayInfo {
  displayName: string;
  verifiedRank: string;
  verifiedRankAbbr: string;
  unit: string;
  isOfficer: boolean;
  trainingLevel: TrainingLevelData;
  trainingLevelAbbr: string;
  xpTotal: number;
  xpToNextLevel: number;
  progressToNextLevel: number;
}

export function getUserDisplayInfo(
  name: string,
  verifiedRank: string | null,
  isOfficer: boolean,
  unit: string,
  xpTotal: number,
  trainingRole: 'officer' | 'soldier'
): UserDisplayInfo {
  const rankInfo = getRankDisplayName(verifiedRank, isOfficer);
  const level = getLevelFromXP(xpTotal);
  const nextLevel = getNextLevel(level.id);
  const xpToNext = getXPToNextLevel(xpTotal);
  const progress = getProgressToNextLevel(xpTotal);

  return {
    displayName: name,
    verifiedRank: rankInfo?.name || (isOfficer ? 'Officer' : 'Soldier'),
    verifiedRankAbbr: rankInfo?.abbr || (isOfficer ? 'OFF' : 'SLR'),
    unit: unit,
    isOfficer: isOfficer,
    trainingLevel: level,
    trainingLevelAbbr: level.abbr,
    xpTotal: xpTotal,
    xpToNextLevel: xpToNext,
    progressToNextLevel: progress,
  };
}
