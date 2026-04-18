import { supabase, DbUser, DbProgress } from './supabase'

const STORAGE_KEY = 'zambia-defence-progress'
const LAST_SYNC_KEY = 'zambia-defence-last-sync'

export interface LocalProgress {
  id: string
  scenarioId: string
  choiceId: string
  isCorrect: boolean
  xpEarned: number
  completedAt: string
}

export interface SyncState {
  lastSyncAt: string | null
  pendingProgress: LocalProgress[]
  isOnline: boolean
}

// Get pending progress from local storage
export function getLocalProgress(): LocalProgress[] {
  if (typeof window === 'undefined') return []

  try {
    const stored = localStorage.getItem(`${STORAGE_KEY}-progress`)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

// Save pending progress to local storage
export function saveLocalProgress(progress: LocalProgress[]): void {
  if (typeof window === 'undefined') return

  try {
    localStorage.setItem(`${STORAGE_KEY}-progress`, JSON.stringify(progress))
  } catch {
    // Storage full or unavailable
  }
}

// Add to pending progress
export function addPendingProgress(progress: LocalProgress): void {
  const existing = getLocalProgress()
  // Replace if same scenario already exists
  const filtered = existing.filter(p => p.scenarioId !== progress.scenarioId)
  saveLocalProgress([...filtered, progress])
}

// Check if online
export function isOnline(): boolean {
  if (typeof window === 'undefined') return false
  return navigator.onLine
}

// Sync pending progress to Supabase
export async function syncToCloud(
  userId: string,
  onProgress: (synced: number, total: number) => void
): Promise<{ success: boolean; synced: number; failed: number }> {
  const pending = getLocalProgress()
  if (pending.length === 0) {
    return { success: true, synced: 0, failed: 0 }
  }

  const syncedIds: string[] = []
  let failed = 0

  for (const item of pending) {
    try {
      const { error } = await supabase
        .from('user_progress')
        .upsert({
          user_id: userId,
          scenario_id: item.scenarioId,
          choice_id: item.choiceId,
          is_correct: item.isCorrect,
          xp_earned: item.xpEarned,
          completed_at: item.completedAt,
        }, {
          onConflict: 'user_id,scenario_id'
        })

      if (error) throw error

      syncedIds.push(item.id)
    } catch {
      failed++
    }

    onProgress(syncedIds.length, pending.length)
  }

  // Remove only successfully synced items from pending queue
  if (syncedIds.length > 0) {
    const remaining = pending.filter(p => !syncedIds.includes(p.id))
    saveLocalProgress(remaining)
  }

  // Update last sync time
  localStorage.setItem(LAST_SYNC_KEY, new Date().toISOString())

  return { success: failed === 0, synced: syncedIds.length, failed }
}

// Fetch progress from cloud
export async function fetchCloudProgress(userId: string): Promise<DbProgress[]> {
  try {
    const { data, error } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId)

    if (error) throw error
    return data || []
  } catch {
    return []
  }
}

// Fetch user from cloud
export async function fetchCloudUser(email: string): Promise<DbUser | null> {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single()

    if (error) throw error
    return data
  } catch {
    return null
  }
}

// Create or update cloud user
export async function upsertCloudUser(user: {
  id: string
  email: string
  name: string
  role: 'officer' | 'soldier'
  currentRank: string
  xpTotal: number
  xpStreak: number
  lastLoginDate: string
  consecutiveFailures: Record<string, number>
  failureCooldownUntil: Record<string, string | null>
}): Promise<DbUser | null> {
  try {
    const { data, error } = await supabase
      .from('users')
      .upsert({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        current_rank: user.currentRank,
        xp_total: user.xpTotal,
        xp_streak: user.xpStreak,
        last_login_date: user.lastLoginDate,
        consecutive_failures: user.consecutiveFailures,
        failure_cooldown_until: user.failureCooldownUntil,
      }, {
        onConflict: 'email'
      })
      .select()
      .single()

    if (error) throw error
    return data
  } catch {
    return null
  }
}

// Get last sync time
export function getLastSyncTime(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(LAST_SYNC_KEY)
}

// Merge cloud progress with local
export function mergeProgress(
  cloudProgress: DbProgress[],
  localProgress: LocalProgress[]
): { merged: LocalProgress[]; conflicts: string[] } {
  const merged: LocalProgress[] = [...cloudProgress.map(p => ({
    id: p.id,
    scenarioId: p.scenario_id,
    choiceId: p.choice_id,
    isCorrect: p.is_correct,
    xpEarned: p.xp_earned,
    completedAt: p.completed_at,
  }))]

  const conflicts: string[] = []

  for (const local of localProgress) {
    const cloudExists = merged.some(m => m.scenarioId === local.scenarioId)
    if (cloudExists) {
      conflicts.push(local.scenarioId)
    } else {
      merged.push(local)
    }
  }

  return { merged, conflicts }
}

// Sync user state (XP, rank, streak)
export async function syncUserState(user: {
  id: string
  email: string
  name: string
  role: 'officer' | 'soldier'
  currentRank: string
  xpTotal: number
  xpStreak: number
  lastLoginDate: string
  consecutiveFailures: Record<string, number>
  failureCooldownUntil: Record<string, string | null>
}): Promise<{ success: boolean; cloudUser: DbUser | null }> {
  const cloudUser = await upsertCloudUser(user)
  return {
    success: cloudUser !== null,
    cloudUser
  }
}
