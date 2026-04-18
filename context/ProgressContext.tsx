'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import {
  syncToCloud,
  fetchCloudUser,
  fetchCloudProgress,
  mergeProgress,
  addPendingProgress,
  LocalProgress,
} from '@/lib/sync';
import { checkAchievements, getAchievementStats, ACHIEVEMENTS, Achievement } from '@/lib/achievements';
import {
  TrainingLevel,
  TRAINING_LEVELS,
  getLevelFromXP,
  getNextLevel,
  getXPToNextLevel,
  getProgressToNextLevel,
  checkLevelUp,
  getUserDisplayInfo,
  UserDisplayInfo,
  ENLISTED_RANKS,
  OFFICER_RANKS,
} from '@/lib/trainingLevels';
import { encryptObject, decryptObject, clearCachedKey } from '@/lib/crypto';

// Type exports
export type { TrainingLevel, UserDisplayInfo };

// ============================================
// USER STATE (Military Authentication Version)
// ============================================

interface UserState {
  // Authentication
  id: string;
  serviceNumber: string;
  nrcNumber: string;
  name: string;
  isVerified: boolean;

  // Verified military details
  verifiedRank: string | null;
  verifiedRankOfficer: string | null;
  unit: string;
  personnelId: string | null;

  // Training
  trainingRole: 'officer' | 'soldier';
  trainingLevel: TrainingLevel;
  xpTotal: number;
  xpStreak: number;
  lastLoginDate: string;

  // Progress
  completedScenarios: string[];
  consecutiveFailures: Record<string, number>;
  failureCooldownUntil: Record<string, string | null>;
  isSynced: boolean;
  lastSyncAt: string | null;
  achievements: string[];

  // Stats
  drillStats: {
    totalSessions: number;
    highScore: number;
    totalCorrect: number;
    totalAnswered: number;
  };

  // Squad
  trustLevel: 'unreliable' | 'developing' | 'reliable' | 'trusted' | 'exemplary';
  trustScore: number;

  // Gamification
  streakShieldActive: boolean;
  lastXPDrop: { amount: number; timestamp: string } | null;
  reviewQueue: string[]; // scenario IDs due for spaced repetition

  // Settings
  settings: {
    fontSize: number;
    theme: string;
    reducedMotion: boolean;
    soundEnabled: boolean;
  };
}

interface ProgressContextType {
  user: UserState | null;
  displayInfo: UserDisplayInfo | null;
  isLoading: boolean;
  isSyncing: boolean;
  syncError: string | null;
  xpToNextLevel: number;
  progressToNextLevel: number;
  currentLevelData: typeof TRAINING_LEVELS[0];
  nextLevelData: typeof TRAINING_LEVELS[0] | null;
  pendingSyncCount: number;
  newAchievements: string[];
  login: (serviceNumber: string, nrcNumber: string) => Promise<{ success: boolean; error?: string }>;
  register: (serviceNumber: string, nrcNumber: string, name: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  addXP: (amount: number) => void;
  completeScenario: (scenarioId: string, choiceId: string, isCorrect: boolean, xpEarned: number) => void;
  recordFailure: (scenarioId: string) => void;
  isOnCooldown: (scenarioId: string) => boolean;
  resetProgress: () => void;
  syncNow: () => Promise<void>;
  updateDrillStats: (score: number, correct: number, total: number) => void;
  clearNewAchievements: () => void;
  updateSettings: (settings: Partial<UserState['settings']>) => void;
}

const STORAGE_KEY = 'zambia-defence-progress';

const defaultUser: UserState = {
  id: '',
  serviceNumber: '',
  nrcNumber: '',
  name: 'Soldier',
  isVerified: false,
  verifiedRank: null,
  verifiedRankOfficer: null,
  unit: '',
  personnelId: null,
  trainingRole: 'soldier',
  trainingLevel: 'recruit',
  xpTotal: 0,
  xpStreak: 0,
  lastLoginDate: new Date().toISOString().split('T')[0],
  completedScenarios: [],
  consecutiveFailures: {},
  failureCooldownUntil: {},
  isSynced: false,
  lastSyncAt: null,
  achievements: [],
  drillStats: {
    totalSessions: 0,
    highScore: 0,
    totalCorrect: 0,
    totalAnswered: 0,
  },
  trustLevel: 'reliable',
  trustScore: 50,
  streakShieldActive: false,
  lastXPDrop: null,
  reviewQueue: [],
  settings: {
    fontSize: 100,
    theme: 'dark',
    reducedMotion: false,
    soundEnabled: true,
  },
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserState | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [pendingCount, setPendingCount] = useState(0);
  const [newAchievements, setNewAchievements] = useState<string[]>([]);

  // Derive display info
  const displayInfo = user ? getUserDisplayInfo(
    user.name,
    user.verifiedRank,
    user.trainingRole === 'officer',
    user.unit,
    user.xpTotal,
    user.trainingRole
  ) : null;

  // Derive level info
  const currentLevelData = user ? getLevelFromXP(user.xpTotal) : TRAINING_LEVELS[0];
  const nextLevelData = user ? getNextLevel(getLevelFromXP(user.xpTotal).id) : null;
  const xpToNextLevel = user ? getXPToNextLevel(user.xpTotal) : TRAINING_LEVELS[1].xpRequired;
  const progressToNextLevel = user ? getProgressToNextLevel(user.xpTotal) : 0;

  // Load from localStorage on mount (with encryption for sensitive data)
  useEffect(() => {
    const loadData = async () => {
      try {
        // Try to load with encryption first
        const encryptedStored = localStorage.getItem(STORAGE_KEY + '_encrypted');
        const plainStored = localStorage.getItem(STORAGE_KEY);

        if (encryptedStored) {
          // Decrypt and load
          const decrypted = await decryptObject<UserState>(encryptedStored);
          if (decrypted) {
            setUser(decrypted);

            // Check daily login bonus
            const today = new Date().toISOString().split('T')[0];
            if (decrypted.lastLoginDate !== today && decrypted.isVerified) {
              setUser(prev => {
                if (!prev) return prev;
                return {
                  ...prev,
                  xpStreak: prev.xpStreak + 1,
                  lastLoginDate: today,
                  xpTotal: prev.xpTotal + 25,
                  isSynced: false,
                };
              });
            }
            setIsLoading(false);
            return;
          }
        }

        if (plainStored) {
          // Legacy plain storage (for migration)
          const parsed = JSON.parse(plainStored);
          setUser(parsed);

          // Check daily login bonus
          const today = new Date().toISOString().split('T')[0];
          if (parsed.lastLoginDate !== today && parsed.isVerified) {
            setUser(prev => {
              if (!prev) return prev;
              return {
                ...prev,
                xpStreak: prev.xpStreak + 1,
                lastLoginDate: today,
                xpTotal: prev.xpTotal + 25,
                isSynced: false,
              };
            });
          }
        }
      } catch {
        setUser(defaultUser);
      }
      setIsLoading(false);
    };

    loadData();
  }, []);

  // Save to localStorage on user change (with encryption for sensitive data)
  useEffect(() => {
    if (user && !isLoading) {
      // Store with encryption for sensitive data
      const storeUser = async () => {
        try {
          const encrypted = await encryptObject(user);
          localStorage.setItem(STORAGE_KEY + '_encrypted', encrypted);
          // Clear plain storage to ensure migration
          localStorage.removeItem(STORAGE_KEY);
        } catch (error) {
          console.error('Failed to encrypt user data:', error);
          // Fallback to plain storage
          localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
        }
      };
      storeUser();
    }
  }, [user, isLoading]);

  // Update pending count
  useEffect(() => {
    const updatePending = () => {
      try {
        const stored = localStorage.getItem(`${STORAGE_KEY}-progress`);
        if (stored) {
          const parsed = JSON.parse(stored);
          setPendingCount(parsed.length);
        } else {
          setPendingCount(0);
        }
      } catch {
        setPendingCount(0);
      }
    };

    updatePending();
    const interval = setInterval(updatePending, 5000);
    return () => clearInterval(interval);
  }, []);

  // Military Authentication
  const login = async (serviceNumber: string, nrcNumber: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // In production, this would call the Supabase function:
      // SELECT * FROM get_or_create_user(p_service_number, p_nrc_number)

      // For now, we'll simulate verification against local data
      // In a real app, you'd call: const { data, error } = await supabase.rpc('get_or_create_user', { p_service_number: serviceNumber, p_nrc_number: nrcNumber })

      // Simulated approved personnel lookup
      const approvedPersonnel: Record<string, { name: string; rank: string; rankOfficer?: string; unit: string; role: 'officer' | 'soldier' }> = {
        'ZDF-001': { name: 'Major General Chanda', rank: 'mg', unit: 'Army Headquarters', role: 'officer' },
        'ZDF-002': { name: 'Colonel Mwila', rank: 'col', unit: '1st Infantry Battalion', role: 'officer' },
        'ZDF-003': { name: 'Lieutenant Colonel Phiri', rank: 'ltc', unit: '2nd Infantry Battalion', role: 'officer' },
        'ZDF-004': { name: 'Major Banda', rank: 'maj', unit: 'Armoured Corps', role: 'officer' },
        'ZDF-005': { name: 'Captain Chanda', rank: 'cpt', unit: 'School of Infantry', role: 'officer' },
        'ZDF-006': { name: 'Lieutenant Mwila', rank: 'lt', unit: 'Engineer Regiment', role: 'officer' },
        'ZDF-007': { name: 'Second Lieutenant Phiri', rank: '2lt', unit: 'Signal Regiment', role: 'officer' },
        'ZDF-101': { name: 'Sergeant Major Chanda', rank: 'sgm', unit: 'Army Headquarters', role: 'soldier' },
        'ZDF-102': { name: 'Warrant Officer Class I Mwila', rank: 'wo1', unit: '1st Infantry Battalion', role: 'soldier' },
        'ZDF-103': { name: 'Staff Sergeant Banda', rank: 'ssgt', unit: '2nd Infantry Battalion', role: 'soldier' },
        'ZDF-104': { name: 'Sergeant Phiri', rank: 'sgt', unit: 'Armoured Corps', role: 'soldier' },
        'ZDF-105': { name: 'Corporal Chanda', rank: 'cpl', unit: 'School of Infantry', role: 'soldier' },
        'ZDF-106': { name: 'Lance Corporal Mwila', rank: 'lcpl', unit: 'Engineer Regiment', role: 'soldier' },
        'ZDF-107': { name: 'Private Banda', rank: 'pte', unit: 'Signal Regiment', role: 'soldier' },
        'ZDF-108': { name: 'Private Phiri', rank: 'pte', unit: '1st Infantry Battalion', role: 'soldier' },
      };

      const personnel = approvedPersonnel[serviceNumber.toUpperCase()];

      if (!personnel) {
        return { success: false, error: 'Service number not found in approved personnel' };
      }

      // Verify NRC (in production, this would be verified server-side)
      // For demo, we'll accept any NRC format

      // Check if existing user
      const stored = localStorage.getItem(STORAGE_KEY);
      let existingUser = null;
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed.serviceNumber === serviceNumber.toUpperCase()) {
            existingUser = parsed;
          }
        } catch {}
      }

      if (existingUser) {
        // Update last login
        const today = new Date().toISOString().split('T')[0];
        const isNewDay = existingUser.lastLoginDate !== today;

        // Calculate streak decay
        let newStreak = existingUser.xpStreak;
        if (isNewDay) {
          const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
          if (existingUser.lastLoginDate !== yesterday) {
            // Missed a day - streak decays unless shield active
            if (existingUser.streakShieldActive) {
              // Shield protects streak
              newStreak = existingUser.xpStreak;
            } else {
              // Decay streak by 1
              newStreak = Math.max(0, existingUser.xpStreak - 1);
            }
          }
          // Increment streak for logging in today
          newStreak = newStreak + 1;
        }

        setUser({
          ...existingUser,
          lastLoginDate: today,
          xpStreak: newStreak,
          xpTotal: isNewDay ? existingUser.xpTotal + 25 : existingUser.xpTotal,
          isSynced: false,
          // Reset shield after use
          streakShieldActive: existingUser.streakShieldActive && isNewDay ? false : existingUser.streakShieldActive,
        });
        setAuthCookie();
        return { success: true };
      }

      // Create new user
      const newUser: UserState = {
        ...defaultUser,
        id: `user-${Date.now()}`,
        serviceNumber: serviceNumber.toUpperCase(),
        nrcNumber: nrcNumber.toUpperCase(),
        name: personnel.name,
        isVerified: true,
        verifiedRank: personnel.rank,
        verifiedRankOfficer: personnel.rankOfficer || null,
        unit: personnel.unit,
        trainingRole: personnel.role,
        trainingLevel: 'recruit',
        lastLoginDate: new Date().toISOString().split('T')[0],
        xpStreak: 1,
        xpTotal: 25, // First login bonus
      };

      setUser(newUser);
      setAuthCookie();
      return { success: true };

    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  // Set auth cookie for middleware
  const setAuthCookie = () => {
    if (typeof document !== 'undefined') {
      document.cookie = 'zdf-auth-verified=true; path=/; max-age=86400';
    }
  };

  // Clear auth cookie on logout
  const clearAuthCookie = () => {
    if (typeof document !== 'undefined') {
      document.cookie = 'zdf-auth-verified=; path=/; max-age=0';
    }
  };

  // Registration - for new personnel not in approved list yet
  // In production, this would add to approved_personnel table via Supabase
  const register = async (serviceNumber: string, nrcNumber: string, name: string): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!name.trim()) {
        return { success: false, error: 'Full name is required' };
      }

      if (!serviceNumber.trim()) {
        return { success: false, error: 'Service number is required' };
      }

      if (!nrcNumber.trim()) {
        return { success: false, error: 'NRC number is required' };
      }

      // Check if service number already registered
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed.serviceNumber === serviceNumber.toUpperCase()) {
            return { success: false, error: 'Service number already registered. Please login.' };
          }
        } catch {}
      }

      // For demo: determine role based on service number pattern
      // In production, this would be set by admin or derived from NRC
      const upperServiceNumber = serviceNumber.toUpperCase();
      const isOfficer = upperServiceNumber.startsWith('ZDF-') && !upperServiceNumber.includes('-1');
      const role: 'officer' | 'soldier' = isOfficer ? 'officer' : 'soldier';

      // Determine rank based on service number for demo
      let rank = 'pte';
      if (upperServiceNumber.includes('-101') || upperServiceNumber.includes('-102')) rank = 'sgt';
      if (upperServiceNumber.includes('-103')) rank = 'ssgt';
      if (upperServiceNumber.includes('-001')) rank = 'mg';
      if (upperServiceNumber.includes('-002')) rank = 'col';
      if (upperServiceNumber.includes('-003')) rank = 'ltc';
      if (upperServiceNumber.includes('-004')) rank = 'maj';
      if (upperServiceNumber.includes('-005')) rank = 'cpt';
      if (upperServiceNumber.includes('-006')) rank = 'lt';
      if (upperServiceNumber.includes('-007')) rank = '2lt';

      // Create new user with user-provided name
      const newUser: UserState = {
        ...defaultUser,
        id: `user-${Date.now()}`,
        serviceNumber: upperServiceNumber,
        nrcNumber: nrcNumber.toUpperCase(),
        name: name.trim(),
        isVerified: true,
        verifiedRank: rank,
        verifiedRankOfficer: null,
        unit: 'ZDF Unit', // Default until Supabase integration
        trainingRole: role,
        trainingLevel: 'recruit',
        lastLoginDate: new Date().toISOString().split('T')[0],
        xpStreak: 1,
        xpTotal: 25, // First login bonus
      };

      setUser(newUser);
      setAuthCookie();
      return { success: true };

    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'Registration failed. Please try again.' };
    }
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_KEY + '_encrypted');
    clearCachedKey();
    clearAuthCookie();
    setUser(null);
  };

  const addXP = useCallback((amount: number) => {
    setUser(prev => {
      if (!prev) return prev;

      let finalAmount = amount;
      let isXPDrop = false;

      // 5% chance of 2x XP drop!
      if (Math.random() < 0.05) {
        finalAmount = amount * 2;
        isXPDrop = true;
      }

      const newXP = prev.xpTotal + finalAmount;
      const oldLevel = getLevelFromXP(prev.xpTotal);
      const newLevel = getLevelFromXP(newXP);

      // Check for level up
      if (newLevel.id !== oldLevel.id) {
        console.log(`Level up! ${oldLevel.name} -> ${newLevel.name}`);
      }

      return {
        ...prev,
        xpTotal: newXP,
        trainingLevel: newLevel.id,
        isSynced: false,
        lastXPDrop: isXPDrop ? { amount: finalAmount, timestamp: new Date().toISOString() } : prev.lastXPDrop,
      };
    });
  }, []);

  const completeScenario = useCallback((scenarioId: string, choiceId: string, isCorrect: boolean, xpEarned: number) => {
    setUser(prev => {
      if (!prev) return prev;
      if (prev.completedScenarios.includes(scenarioId)) return prev;

      // Add to pending sync
      addPendingProgress({
        id: `${prev.id}-${scenarioId}`,
        scenarioId,
        choiceId,
        isCorrect,
        xpEarned,
        completedAt: new Date().toISOString(),
      });

      // Check for new achievements
      const newAchievementsList: Achievement[] = [];
      const stats = getAchievementStats(
        [...prev.completedScenarios, scenarioId],
        prev.xpStreak,
        prev.trainingLevel,
        prev.lastLoginDate
      );
      const unlocked = checkAchievements(prev.achievements, stats);
      unlocked.forEach(a => {
        newAchievementsList.push(a);
      });

      // Grant XP for each unlocked achievement
      const achievementXP = newAchievementsList.reduce((sum, a) => sum + a.xpReward, 0);
      const totalXP = xpEarned + achievementXP;
      const newXP = prev.xpTotal + totalXP;
      const newLevel = getLevelFromXP(newXP);

      // Update new achievements state if any unlocked
      if (newAchievementsList.length > 0) {
        setNewAchievements(prev => [...prev, ...newAchievementsList.map(a => a.id)]);
      }

      return {
        ...prev,
        completedScenarios: [...prev.completedScenarios, scenarioId],
        consecutiveFailures: {
          ...prev.consecutiveFailures,
          [scenarioId]: 0,
        },
        achievements: [...prev.achievements, ...newAchievementsList.map(a => a.id)],
        xpTotal: newXP,
        trainingLevel: newLevel.id,
        isSynced: false,
      };
    });
  }, []);

  const recordFailure = useCallback((scenarioId: string) => {
    setUser(prev => {
      if (!prev) return prev;

      const currentFailures = (prev.consecutiveFailures[scenarioId] || 0) + 1;
      const newCooldown = currentFailures >= 3
        ? new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
        : null;

      return {
        ...prev,
        consecutiveFailures: {
          ...prev.consecutiveFailures,
          [scenarioId]: currentFailures,
        },
        failureCooldownUntil: {
          ...prev.failureCooldownUntil,
          [scenarioId]: newCooldown,
        },
        isSynced: false,
      };
    });
  }, []);

  const isOnCooldown = useCallback((scenarioId: string): boolean => {
    const cooldownUntil = user?.failureCooldownUntil?.[scenarioId];
    if (!cooldownUntil) return false;
    return new Date(cooldownUntil) > new Date();
  }, [user?.failureCooldownUntil]);

  const resetProgress = useCallback(() => {
    if (user) {
      const resetUser: UserState = {
        ...defaultUser,
        id: user.id,
        serviceNumber: user.serviceNumber,
        nrcNumber: user.nrcNumber,
        name: user.name,
        isVerified: user.isVerified,
        verifiedRank: user.verifiedRank,
        verifiedRankOfficer: user.verifiedRankOfficer,
        unit: user.unit,
        trainingRole: user.trainingRole,
        personnelId: user.personnelId,
      };
      setUser(resetUser);
    }
  }, [user]);

  const syncNow = useCallback(async () => {
    if (!user?.serviceNumber || isSyncing) return;

    setIsSyncing(true);
    setSyncError(null);

    try {
      // In production, sync to Supabase
      // await syncToCloud(user.id);

      setUser(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          isSynced: true,
          lastSyncAt: new Date().toISOString(),
        };
      });
    } catch (error) {
      setSyncError('Sync failed. Will retry when online.');
    } finally {
      setIsSyncing(false);
    }
  }, [user, isSyncing]);

  const updateDrillStats = useCallback((score: number, correct: number, total: number) => {
    setUser(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        drillStats: {
          totalSessions: prev.drillStats.totalSessions + 1,
          highScore: Math.max(prev.drillStats.highScore, score),
          totalCorrect: prev.drillStats.totalCorrect + correct,
          totalAnswered: prev.drillStats.totalAnswered + total,
        },
        isSynced: false,
      };
    });
  }, []);

  const clearNewAchievements = useCallback(() => {
    setNewAchievements([]);
  }, []);

  const updateSettings = useCallback((settings: Partial<UserState['settings']>) => {
    setUser(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        settings: {
          ...prev.settings,
          ...settings,
        },
        isSynced: false,
      };
    });
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        user,
        displayInfo,
        isLoading,
        isSyncing,
        syncError,
        xpToNextLevel,
        progressToNextLevel,
        currentLevelData,
        nextLevelData,
        pendingSyncCount: pendingCount,
        newAchievements,
        login,
        register,
        logout,
        addXP,
        completeScenario,
        recordFailure,
        isOnCooldown,
        resetProgress,
        syncNow,
        updateDrillStats,
        clearNewAchievements,
        updateSettings,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}

// Re-export training levels
export { TRAINING_LEVELS, getLevelFromXP, getNextLevel, getXPToNextLevel, getProgressToNextLevel, checkLevelUp, ENLISTED_RANKS, OFFICER_RANKS };
