import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

// Helper types for database
export interface DbUser {
  id: string
  email: string
  name: string
  role: 'officer' | 'soldier'
  current_rank: string
  xp_total: number
  xp_streak: number
  last_login_date: string | null
  consecutive_failures: Record<string, number>
  failure_cooldown_until: Record<string, string | null>
  created_at: string
  updated_at: string
}

export interface DbProgress {
  id: string
  user_id: string
  scenario_id: string
  choice_id: string
  is_correct: boolean
  xp_earned: number
  completed_at: string
}

export interface DbScenario {
  id: string
  title: string
  role: 'officer' | 'soldier' | 'both'
  difficulty: 'easy' | 'medium' | 'hard'
  category: string
  xp_multiplier: number
  situation: string
  consequence_of_correct: string
  consequence_of_wrong: string
  consequence_tree_id: string | null
  law_reference: string
  legal_text: string
  learning_points: string[]
  is_active: boolean
  created_at: string
}

export interface DbChoice {
  id: string
  scenario_id: string
  text: string
  is_correct: boolean
  consequence: string
  legal_basis: string
  explanation: string
  downstream_effect: string | null
  sort_order: number
}
