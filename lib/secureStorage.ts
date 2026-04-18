// Secure localStorage wrapper for sensitive user data
// This provides encryption for PII stored in localStorage

import { secureSetObject, secureGetObject, clearCachedKey } from './crypto';

const STORAGE_KEY = 'zambia-defence-progress';

// Store sensitive fields separately with encryption
const SENSITIVE_FIELDS = ['serviceNumber', 'nrcNumber'] as const;
const SENSITIVE_STORAGE_KEY = 'zdf_sensitive_data';

interface SensitiveData {
  serviceNumber: string;
  nrcNumber: string;
}

interface PublicUserData {
  // Non-sensitive user data (can be stored in plain localStorage for performance)
  id: string;
  name: string;
  isVerified: boolean;
  verifiedRank: string | null;
  verifiedRankOfficer: string | null;
  unit: string;
  personnelId: string | null;
  trainingRole: 'officer' | 'soldier';
  trainingLevel: string;
  xpTotal: number;
  xpStreak: number;
  lastLoginDate: string;
  completedScenarios: string[];
  consecutiveFailures: Record<string, number>;
  failureCooldownUntil: Record<string, string | null>;
  isSynced: boolean;
  lastSyncAt: string | null;
  achievements: string[];
  drillStats: {
    totalSessions: number;
    highScore: number;
    totalCorrect: number;
    totalAnswered: number;
  };
  trustLevel: 'unreliable' | 'developing' | 'reliable' | 'trusted' | 'exemplary';
  trustScore: number;
  streakShieldActive: boolean;
  lastXPDrop: { amount: number; timestamp: string } | null;
  reviewQueue: string[];
  settings: {
    fontSize: number;
    theme: string;
    reducedMotion: boolean;
    soundEnabled: boolean;
  };
}

// Store user data with encryption for sensitive fields
export async function secureStoreUser(userData: Record<string, unknown>): Promise<void> {
  // Extract sensitive data
  const sensitiveData: SensitiveData = {
    serviceNumber: (userData.serviceNumber as string) || '',
    nrcNumber: (userData.nrcNumber as string) || '',
  };

  // Create public data without sensitive fields
  const publicData: Record<string, unknown> = { ...userData };
  SENSITIVE_FIELDS.forEach(field => {
    delete publicData[field];
  });

  // Store sensitive data encrypted
  await secureSetObject(SENSITIVE_STORAGE_KEY, sensitiveData);

  // Store public data in plain localStorage (for performance)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(publicData));
}

// Retrieve user data with decryption
export async function secureRetrieveUser(): Promise<Record<string, unknown> | null> {
  // Get sensitive data (decrypted)
  const sensitiveData = await secureGetObject<SensitiveData>(SENSITIVE_STORAGE_KEY);

  // Get public data
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;

  try {
    const publicData = JSON.parse(stored);

    // Merge sensitive data (decrypted) with public data
    if (sensitiveData) {
      return {
        ...publicData,
        ...sensitiveData,
      };
    }

    return publicData;
  } catch {
    return null;
  }
}

// Clear all stored user data (call on logout)
export function secureClearUser(): void {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(SENSITIVE_STORAGE_KEY);
  clearCachedKey();
}

// Store just sensitive data
export async function storeSensitiveData(data: SensitiveData): Promise<void> {
  await secureSetObject(SENSITIVE_STORAGE_KEY, data);
}

// Retrieve sensitive data
export async function getSensitiveData(): Promise<SensitiveData | null> {
  return secureGetObject<SensitiveData>(SENSITIVE_STORAGE_KEY);
}

// Check if user has stored sensitive data
export function hasStoredCredentials(): boolean {
  return localStorage.getItem(SENSITIVE_STORAGE_KEY) !== null;
}

// Update specific sensitive field
export async function updateSensitiveField<K extends keyof SensitiveData>(
  field: K,
  value: SensitiveData[K]
): Promise<void> {
  const current = await getSensitiveData();
  if (current) {
    current[field] = value;
    await storeSensitiveData(current);
  }
}