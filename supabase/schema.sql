-- Zambia Defence Act Learning System - Database Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- ENUMS
-- ============================================

CREATE TYPE user_role AS ENUM ('officer', 'soldier');
CREATE TYPE difficulty AS ENUM ('easy', 'medium', 'hard');

-- ============================================
-- TABLES
-- ============================================

-- Users table
CREATE TABLE public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL DEFAULT 'Soldier',
  role user_role NOT NULL DEFAULT 'soldier',
  current_rank TEXT NOT NULL DEFAULT 'pte',
  xp_total INTEGER NOT NULL DEFAULT 0,
  xp_streak INTEGER NOT NULL DEFAULT 0,
  last_login_date DATE,
  consecutive_failures JSONB DEFAULT '{}',
  failure_cooldown_until JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Scenarios table (master data)
CREATE TABLE public.scenarios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('officer', 'soldier', 'both')),
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  category TEXT NOT NULL,
  xp_multiplier NUMERIC(3,2) DEFAULT 1.00,
  situation TEXT NOT NULL,
  consequence_of_correct TEXT NOT NULL,
  consequence_of_wrong TEXT NOT NULL,
  consequence_tree_id TEXT,
  law_reference TEXT NOT NULL,
  legal_text TEXT NOT NULL,
  learning_points TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Choices table
CREATE TABLE public.choices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scenario_id UUID NOT NULL REFERENCES public.scenarios(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL DEFAULT FALSE,
  consequence TEXT NOT NULL,
  legal_basis TEXT NOT NULL,
  explanation TEXT NOT NULL,
  downstream_effect TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- User progress (completed scenarios)
CREATE TABLE public.user_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  scenario_id UUID NOT NULL REFERENCES public.scenarios(id) ON DELETE CASCADE,
  choice_id UUID NOT NULL REFERENCES public.choices(id),
  is_correct BOOLEAN NOT NULL,
  xp_earned INTEGER NOT NULL DEFAULT 0,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, scenario_id)
);

-- User consequence flags (for tracking downstream effects)
CREATE TABLE public.user_consequence_flags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  scenario_id UUID NOT NULL REFERENCES public.scenarios(id) ON DELETE CASCADE,
  flag_type TEXT NOT NULL CHECK (flag_type IN ('positive', 'negative')),
  flag_key TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Achievements
CREATE TABLE public.achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  requirement JSONB NOT NULL,
  xp_reward INTEGER NOT NULL DEFAULT 100,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- User achievements (unlocked)
CREATE TABLE public.user_achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  achievement_id UUID NOT NULL REFERENCES public.achievements(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

-- Daily challenges
CREATE TABLE public.daily_challenges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  challenge_date DATE UNIQUE NOT NULL,
  scenario_id UUID NOT NULL REFERENCES public.scenarios(id),
  bonus_xp INTEGER NOT NULL DEFAULT 75,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_consequence_flags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;

-- Users: users can only see/edit their own profile
CREATE POLICY "Users can view own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- User progress: users can only see/edit their own progress
CREATE POLICY "Users can view own progress" ON public.user_progress
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress" ON public.user_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress" ON public.user_progress
  FOR UPDATE USING (auth.uid() = user_id);

-- Consequence flags: users can only see/edit their own
CREATE POLICY "Users can view own flags" ON public.user_consequence_flags
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own flags" ON public.user_consequence_flags
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Achievements: public read, managed by system
CREATE POLICY "Anyone can view achievements" ON public.achievements
  FOR SELECT USING (true);

-- User achievements: users can see their own
CREATE POLICY "Users can view own achievements" ON public.user_achievements
  FOR SELECT USING (auth.uid() = user_id);

-- Scenarios and choices: public read
CREATE POLICY "Anyone can view scenarios" ON public.scenarios
  FOR SELECT USING (is_active = true);

CREATE POLICY "Anyone can view choices" ON public.choices
  FOR SELECT USING (true);

-- Daily challenges: public read
CREATE POLICY "Anyone can view daily challenges" ON public.daily_challenges
  FOR SELECT USING (true);

-- ============================================
-- FUNCTIONS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for users updated_at
CREATE TRIGGER users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Function to get or create user
CREATE OR REPLACE FUNCTION public.get_or_create_user(
  p_email TEXT,
  p_name TEXT DEFAULT 'Soldier',
  p_role user_role DEFAULT 'soldier'
) RETURNS public.users AS $$
DECLARE
  v_user public.users;
BEGIN
  SELECT * INTO v_user FROM public.users WHERE email = p_email;
  IF v_user IS NULL THEN
    INSERT INTO public.users (email, name, role)
    VALUES (p_email, p_name, p_role)
    RETURNING * INTO v_user;
  END IF;
  RETURN v_user;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to sync user progress
CREATE OR REPLACE FUNCTION public.sync_user_progress(
  p_user_id UUID,
  p_scenario_id UUID,
  p_choice_id UUID,
  p_is_correct BOOLEAN,
  p_xp_earned INTEGER
) RETURNS public.user_progress AS $$
DECLARE
  v_progress public.user_progress;
BEGIN
  INSERT INTO public.user_progress (user_id, scenario_id, choice_id, is_correct, xp_earned)
  VALUES (p_user_id, p_scenario_id, p_choice_id, p_is_correct, p_xp_earned)
  ON CONFLICT (user_id, scenario_id) DO UPDATE
    SET choice_id = EXCLUDED.choice_id,
        is_correct = EXCLUDED.is_correct,
        xp_earned = EXCLUDED.xp_earned,
        completed_at = NOW()
  RETURNING * INTO v_progress;
  RETURN v_progress;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- SEED DATA - Achievements
-- ============================================

INSERT INTO public.achievements (name, description, icon, requirement, xp_reward) VALUES
  ('Lawful Thinker', 'Complete 10 scenarios correctly', '⚖️', '{"type": "scenarios_completed", "count": 10}', 100),
  ('Discipline Master', 'Maintain a 7-day streak', '🎖️', '{"type": "streak_days", "count": 7}', 200),
  ('Chain of Command', 'Complete all obedience scenarios', '🔗', '{"type": "category_complete", "category": "Disobedience"}', 300),
  ('Field Legal Expert', 'Score 100% on 5 hard scenarios', '📜', '{"type": "hard_scenarios_perfect", "count": 5}', 250),
  ('Quick Drill', 'Complete 20 drill questions in a row', '⚡', '{"type": "drill_streak", "count": 20}', 150),
  ('Private to Pro', 'Reach Corporal rank', '🪖', '{"type": "rank_reached", "rank": "cpl"}', 100),
  ('Untouchable', 'Complete 50 scenarios with no wrong answers', '🛡️', '{"type": "perfect_scenarios", "count": 50}', 500),
  ('Zambia Defender', 'Complete all categories', '🇿🇲', '{"type": "all_categories_complete"}', 1000),
  ('Leader''s Voice', 'Successfully mentor 10 soldiers', '👔', '{"type": "soldiers_mentored", "count": 10}', 200),
  ('Loyal Soldier', 'Maintain a 30-day streak', '⭐', '{"type": "streak_days", "count": 30}', 300);

-- ============================================
-- INDEXES
-- ============================================

CREATE INDEX idx_user_progress_user_id ON public.user_progress(user_id);
CREATE INDEX idx_user_progress_scenario_id ON public.user_progress(scenario_id);
CREATE INDEX idx_user_achievements_user_id ON public.user_achievements(user_id);
CREATE INDEX idx_choices_scenario_id ON public.choices(scenario_id);
CREATE INDEX idx_scenarios_category ON public.scenarios(category);
CREATE INDEX idx_scenarios_role ON public.scenarios(role);
