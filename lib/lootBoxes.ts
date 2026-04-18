// Achievement Loot Box System

const LOOT_KEY = 'zambia-defence-loot';

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface LootItem {
  id: string;
  type: 'xp' | 'achievement' | 'badge' | 'streak_shield' | 'title';
  name: string;
  description: string;
  value: number | string;
  rarity: Rarity;
  icon: string;
}

export interface LootBox {
  id: string;
  name: string;
  description: string;
  cost: number; // XP cost to open (0 = free)
  contents: LootItem[];
  color: string;
  icon: string;
}

export interface LootHistory {
  id: string;
  boxId: string;
  openedAt: string;
  item: LootItem;
}

export interface UserLootState {
  lastFreeBox: string | null; // ISO date of last free box
  totalBoxesOpened: number;
  history: LootHistory[];
}

// Rarity colors and chances
export const RARITY_CONFIG: Record<Rarity, { color: string; chance: number }> = {
  common: { color: '#8B949E', chance: 0.50 },
  rare: { color: '#3B82F6', chance: 0.30 },
  epic: { color: '#8B5CF6', chance: 0.15 },
  legendary: { color: '#F59E0B', chance: 0.05 },
};

// Define loot boxes
export const LOOT_BOXES: Record<string, LootBox> = {
  bronze: {
    id: 'bronze',
    name: 'Bronze Box',
    description: 'A daily reward for dedicated soldiers',
    cost: 0, // Free daily
    color: '#CD7F32',
    icon: '📦',
    contents: [
      { id: 'xp_50', type: 'xp', name: '50 XP Bonus', description: 'Common reward', value: 50, rarity: 'common', icon: '⚡' },
      { id: 'xp_75', type: 'xp', name: '75 XP Bonus', description: 'Uncommon find', value: 75, rarity: 'rare', icon: '⚡' },
      { id: 'xp_100', type: 'xp', name: '100 XP Bonus', description: 'Rare reward', value: 100, rarity: 'epic', icon: '⚡' },
      { id: 'xp_200', type: 'xp', name: '200 XP Bonus', description: 'Legendary jackpot!', value: 200, rarity: 'legendary', icon: '💫' },
      { id: 'shield', type: 'streak_shield', name: 'Streak Shield', description: 'Protect your streak for one missed day', value: 'shield', rarity: 'rare', icon: '🛡️' },
      { id: 'badge_novice', type: 'achievement', name: 'Novice Soldier', description: 'Complete 5 scenarios', value: 'novice_soldier', rarity: 'common', icon: '🎖️' },
    ],
  },
  silver: {
    id: 'silver',
    name: 'Silver Box',
    description: 'Premium rewards for serious learners',
    cost: 500, // XP cost
    color: '#C0C0C0',
    icon: '🎁',
    contents: [
      { id: 'xp_200', type: 'xp', name: '200 XP Bonus', description: 'Common reward', value: 200, rarity: 'common', icon: '⚡' },
      { id: 'xp_350', type: 'xp', name: '350 XP Bonus', description: 'Rare find', value: 350, rarity: 'rare', icon: '⚡' },
      { id: 'xp_500', type: 'xp', name: '500 XP Bonus', description: 'Epic reward', value: 500, rarity: 'epic', icon: '💫' },
      { id: 'xp_1000', type: 'xp', name: '1000 XP Bonus', description: 'LEGENDARY JACKPOT!', value: 1000, rarity: 'legendary', icon: '👑' },
      { id: 'shield', type: 'streak_shield', name: 'Streak Shield', description: 'Protect your streak', value: 'shield', rarity: 'rare', icon: '🛡️' },
      { id: 'badge_learner', type: 'achievement', name: 'Dedicated Learner', description: 'Complete 10 scenarios', value: 'dedicated_learner', rarity: 'epic', icon: '📚' },
      { id: 'title_veteran', type: 'title', name: 'Veteran Title', description: 'Unlocks "Veteran" title', value: 'Veteran', rarity: 'legendary', icon: '🎖️' },
    ],
  },
  gold: {
    id: 'gold',
    name: 'Gold Box',
    description: 'The ultimate reward chest',
    cost: 1000, // XP cost
    color: '#FFD700',
    icon: '🏆',
    contents: [
      { id: 'xp_500', type: 'xp', name: '500 XP Bonus', description: 'Common reward', value: 500, rarity: 'common', icon: '⚡' },
      { id: 'xp_750', type: 'xp', name: '750 XP Bonus', description: 'Rare find', value: 750, rarity: 'rare', icon: '⚡' },
      { id: 'xp_1000', type: 'xp', name: '1000 XP Bonus', description: 'Epic reward', value: 1000, rarity: 'epic', icon: '💫' },
      { id: 'xp_2500', type: 'xp', name: '2500 XP Bonus', description: 'LEGENDARY JACKPOT!!!', value: 2500, rarity: 'legendary', icon: '👑' },
      { id: 'shield', type: 'streak_shield', name: 'Streak Shield', description: 'Protect your streak', value: 'shield', rarity: 'epic', icon: '🛡️' },
      { id: 'badge_expert', type: 'achievement', name: 'Legal Expert', description: 'Complete all 50 scenarios', value: 'legal_expert', rarity: 'epic', icon: '⚖️' },
      { id: 'title_legend', type: 'title', name: 'Legend Title', description: 'Unlocks "Legend" title', value: 'Legend', rarity: 'legendary', icon: '⭐' },
    ],
  },
};

// Get user loot state
export function getUserLootState(): UserLootState {
  try {
    const stored = localStorage.getItem(LOOT_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {}
  return {
    lastFreeBox: null,
    totalBoxesOpened: 0,
    history: [],
  };
}

// Save user loot state
function saveUserLootState(state: UserLootState): void {
  localStorage.setItem(LOOT_KEY, JSON.stringify(state));
}

// Check if free box is available today
export function canOpenFreeBox(): boolean {
  const state = getUserLootState();
  if (!state.lastFreeBox) return true;

  const lastFree = new Date(state.lastFreeBox);
  const today = new Date();
  lastFree.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  return today.getTime() > lastFree.getTime();
}

// Roll for a loot item based on rarity
function rollLootItem(contents: LootItem[]): LootItem {
  const roll = Math.random();
  let cumulative = 0;

  // Sort by rarity order
  const sortedContents = [...contents].sort((a, b) => {
    const order: Rarity[] = ['common', 'rare', 'epic', 'legendary'];
    return order.indexOf(a.rarity) - order.indexOf(b.rarity);
  });

  for (const item of sortedContents) {
    cumulative += RARITY_CONFIG[item.rarity].chance;
    if (roll < cumulative) {
      return item;
    }
  }

  // Fallback to common
  return contents.find(c => c.rarity === 'common') || contents[0];
}

// Open a loot box
export function openLootBox(boxId: string): { success: boolean; item?: LootItem; error?: string; xpSpent?: number } {
  const box = LOOT_BOXES[boxId];
  if (!box) {
    return { success: false, error: 'Box not found' };
  }

  const state = getUserLootState();

  // Check if free box is available
  if (box.cost === 0) {
    if (!canOpenFreeBox()) {
      return { success: false, error: 'Free box already opened today' };
    }
  } else {
    // Would need to check XP - for now, assume they have enough
    // In real implementation, check against user XP
  }

  // Roll for item
  const item = rollLootItem(box.contents);

  // Update state
  const newHistory: LootHistory = {
    id: `history-${Date.now()}`,
    boxId,
    openedAt: new Date().toISOString(),
    item,
  };

  state.history.unshift(newHistory);
  state.history = state.history.slice(0, 50); // Keep last 50
  state.totalBoxesOpened += 1;

  if (box.cost === 0) {
    state.lastFreeBox = new Date().toISOString();
  }

  saveUserLootState(state);

  return {
    success: true,
    item,
    xpSpent: box.cost,
  };
}

// Get loot history
export function getLootHistory(): LootHistory[] {
  return getUserLootState().history;
}

// Get total boxes opened
export function getTotalBoxesOpened(): number {
  return getUserLootState().totalBoxesOpened;
}
