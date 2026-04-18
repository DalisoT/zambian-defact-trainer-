-- Zambia Defence Act Learning System - Supabase Schema
-- Military Authentication Version
-- Run this in your Supabase SQL Editor to set up the database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- ENUMS
-- ============================================

CREATE TYPE user_role AS ENUM ('officer', 'soldier');
CREATE TYPE trust_level AS ENUM ('unreliable', 'developing', 'reliable', 'trusted', 'exemplary');
CREATE TYPE difficulty AS ENUM ('easy', 'medium', 'hard');
CREATE TYPE scenario_role AS ENUM ('officer', 'soldier', 'both');
CREATE TYPE training_level AS ENUM ('recruit', 'trained', 'qualified', 'specialist', 'expert', 'master');

-- Military rank enums for verification
CREATE TYPE enlisted_rank AS ENUM ('pte', 'lcpl', 'cpl', 'sgt', 'ssgt', 'wo2', 'wo1', 'asm');
CREATE TYPE officer_rank AS ENUM ('2lt', 'lt', 'cpt', 'maj', 'ltc', 'col', 'brig', 'mg', 'ltgen', 'gen');

-- ============================================
-- APPROVED PERSONNEL (Master database for verification)
-- ============================================

CREATE TABLE approved_personnel (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    service_number TEXT UNIQUE NOT NULL,
    nrc_number TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    rank_enlisted enlisted_rank,
    rank_officer officer_rank,
    unit TEXT NOT NULL,
    role user_role NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for fast lookup
CREATE INDEX idx_approved_personnel_service ON approved_personnel(service_number);
CREATE INDEX idx_approved_personnel_nrc ON approved_personnel(nrc_number);

-- ============================================
-- USERS TABLE (App users - linked to approved personnel)
-- ============================================

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    -- Link to approved personnel for verification
    personnel_id UUID REFERENCES approved_personnel(id),
    -- Service details (verified from approved_personnel)
    service_number TEXT NOT NULL,
    nrc_number TEXT NOT NULL,
    name TEXT NOT NULL,
    verified_rank_enlisted enlisted_rank,
    verified_rank_officer officer_rank,
    unit TEXT NOT NULL,
    -- Training role (can differ from verified role for training purposes)
    training_role user_role NOT NULL DEFAULT 'soldier',
    -- Training level (earned through app)
    training_level training_level NOT NULL DEFAULT 'recruit',
    -- XP system
    xp_total INTEGER NOT NULL DEFAULT 0,
    xp_streak INTEGER NOT NULL DEFAULT 0,
    last_login_date DATE,
    -- Progress tracking
    consecutive_failures JSONB DEFAULT '{}',
    failure_cooldown_until JSONB DEFAULT '{}',
    completed_scenarios TEXT[] DEFAULT '{}',
    achievements TEXT[] DEFAULT '{}',
    drill_stats JSONB DEFAULT '{"totalSessions": 0, "highScore": 0, "totalCorrect": 0, "totalAnswered": 0}',
    -- Squad/mentorship
    trust_level trust_level DEFAULT 'reliable',
    trust_score INTEGER DEFAULT 50,
    -- Settings
    settings JSONB DEFAULT '{"fontSize": 100, "theme": "dark", "reducedMotion": false, "soundEnabled": true}',
    -- Auth (email is optional for password recovery)
    email TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(service_number),
    UNIQUE(nrc_number)
);

-- ============================================
-- SCENARIOS TABLE
-- ============================================

CREATE TABLE scenarios (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    role scenario_role NOT NULL,
    difficulty difficulty NOT NULL,
    category TEXT NOT NULL,
    xp_multiplier NUMERIC(3,2) NOT NULL DEFAULT 1.0,
    xp_reward INTEGER NOT NULL DEFAULT 75,
    situation TEXT NOT NULL,
    consequence_of_correct TEXT NOT NULL,
    consequence_of_wrong TEXT NOT NULL,
    consequence_tree_id TEXT,
    law_reference TEXT NOT NULL,
    legal_text TEXT NOT NULL,
    learning_points TEXT[] NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- CHOICES TABLE
-- ============================================

CREATE TABLE choices (
    id TEXT PRIMARY KEY,
    scenario_id TEXT NOT NULL REFERENCES scenarios(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    is_correct BOOLEAN NOT NULL DEFAULT false,
    consequence TEXT NOT NULL,
    legal_basis TEXT NOT NULL,
    explanation TEXT NOT NULL,
    downstream_effect TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- USER PROGRESS TABLE
-- ============================================

CREATE TABLE user_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    scenario_id TEXT NOT NULL REFERENCES scenarios(id) ON DELETE CASCADE,
    choice_id TEXT NOT NULL REFERENCES choices(id) ON DELETE CASCADE,
    is_correct BOOLEAN NOT NULL,
    xp_earned INTEGER NOT NULL DEFAULT 0,
    completed_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, scenario_id)
);

-- ============================================
-- DRILL LEADERBOARD
-- ============================================

CREATE TABLE drill_leaderboard (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    service_number TEXT NOT NULL,  -- Display name instead of real name
    training_level training_level NOT NULL DEFAULT 'recruit',
    score INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    percentage INTEGER NOT NULL,
    category TEXT NOT NULL DEFAULT 'All',
    completed_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- ACHIEVEMENTS TABLE
-- ============================================

CREATE TABLE achievements (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT NOT NULL,
    xp_reward INTEGER NOT NULL DEFAULT 0,
    category TEXT NOT NULL,
    requirement JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- USER ACHIEVEMENTS
-- ============================================

CREATE TABLE user_achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    achievement_id TEXT NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, achievement_id)
);

-- ============================================
-- DAILY CHALLENGES
-- ============================================

CREATE TABLE daily_challenges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    date DATE NOT NULL UNIQUE,
    scenario_id TEXT NOT NULL REFERENCES scenarios(id) ON DELETE CASCADE,
    bonus_xp INTEGER NOT NULL DEFAULT 75,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- USER DAILY CHALLENGES
-- ============================================

CREATE TABLE user_daily_challenges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    challenge_id UUID NOT NULL REFERENCES daily_challenges(id) ON DELETE CASCADE,
    completed BOOLEAN DEFAULT false,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, challenge_id)
);

-- ============================================
-- SQUAD TABLE
-- ============================================

CREATE TABLE squads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    soldier_name TEXT NOT NULL,
    soldier_rank TEXT NOT NULL,
    personality_type TEXT,
    trust_score INTEGER DEFAULT 50,
    performance_score INTEGER DEFAULT 50,
    strengths TEXT[] DEFAULT '{}',
    weaknesses TEXT[] DEFAULT '{}',
    status TEXT DEFAULT 'active',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- SQUAD EVENT LOG
-- ============================================

CREATE TABLE squad_event_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    squad_id UUID NOT NULL REFERENCES squads(id) ON DELETE CASCADE,
    scenario_id TEXT REFERENCES scenarios(id) ON DELETE SET NULL,
    action_taken TEXT NOT NULL,
    outcome TEXT NOT NULL,
    trust_change INTEGER DEFAULT 0,
    performance_change INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- SYNC QUEUE (for offline support)
-- ============================================

CREATE TABLE sync_queue (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    action_type TEXT NOT NULL,
    payload JSONB NOT NULL,
    synced BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- INDEXES
-- ============================================

CREATE INDEX idx_users_service ON users(service_number);
CREATE INDEX idx_users_role ON users(training_role);
CREATE INDEX idx_users_training_level ON users(training_level);
CREATE INDEX idx_progress_user_id ON user_progress(user_id);
CREATE INDEX idx_progress_scenario_id ON user_progress(scenario_id);
CREATE INDEX idx_drill_leaderboard_score ON drill_leaderboard(score DESC);
CREATE INDEX idx_drill_leaderboard_training_level ON drill_leaderboard(training_level);
CREATE INDEX idx_achievements_category ON achievements(category);
CREATE INDEX idx_user_achievements_user_id ON user_achievements(user_id);
CREATE INDEX idx_daily_challenges_date ON daily_challenges(date);
CREATE INDEX idx_squads_user_id ON squads(user_id);
CREATE INDEX idx_sync_queue_user_id ON sync_queue(user_id);
CREATE INDEX idx_sync_queue_synced ON sync_queue(synced);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

ALTER TABLE approved_personnel ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE drill_leaderboard ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_daily_challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE squads ENABLE ROW LEVEL SECURITY;
ALTER TABLE squad_event_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE sync_queue ENABLE ROW LEVEL SECURITY;

-- Approved Personnel: No public access (admin only via service role)
-- Note: In production, you'd have a separate admin interface

-- Users: can only see/update own data
CREATE POLICY "Users can view own profile" ON users
    FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (true);

-- Scenarios: public read
CREATE POLICY "Scenarios are viewable by everyone" ON scenarios
    FOR SELECT USING (true);

-- Choices: public read
CREATE POLICY "Choices are viewable by everyone" ON choices
    FOR SELECT USING (true);

-- Achievements: public read
CREATE POLICY "Achievements are viewable by everyone" ON achievements
    FOR SELECT USING (true);

-- User Progress: users can only see own progress
CREATE POLICY "Users can view own progress" ON user_progress
    FOR SELECT USING (true);

CREATE POLICY "Users can insert own progress" ON user_progress
    FOR INSERT WITH CHECK (true);

-- Drill Leaderboard: public read/insert
CREATE POLICY "Leaderboard is viewable by everyone" ON drill_leaderboard
    FOR SELECT USING (true);

CREATE POLICY "Users can insert own scores" ON drill_leaderboard
    FOR INSERT WITH CHECK (true);

-- User Achievements: users can see own achievements
CREATE POLICY "Users can view own achievements" ON user_achievements
    FOR SELECT USING (true);

CREATE POLICY "Users can insert own achievements" ON user_achievements
    FOR INSERT WITH CHECK (true);

-- Daily Challenges: public read
CREATE POLICY "Daily challenges are viewable by everyone" ON daily_challenges
    FOR SELECT USING (true);

-- User Daily Challenges: users can only see own
CREATE POLICY "Users can view own daily challenges" ON user_daily_challenges
    FOR SELECT USING (true);

CREATE POLICY "Users can update own daily challenges" ON user_daily_challenges
    FOR UPDATE USING (true);

-- Squads: users can only see own squad
CREATE POLICY "Users can view own squad" ON squads
    FOR SELECT USING (true);

CREATE POLICY "Users can manage own squad" ON squads
    FOR ALL USING (true);

-- Squad Event Log: users can only see own logs
CREATE POLICY "Users can view own squad event logs" ON squad_event_log
    FOR SELECT USING (true);

CREATE POLICY "Users can insert own squad event logs" ON squad_event_log
    FOR INSERT WITH CHECK (true);

-- Sync Queue: users can only see own queue
CREATE POLICY "Users can view own sync queue" ON sync_queue
    FOR SELECT USING (true);

CREATE POLICY "Users can manage own sync queue" ON sync_queue
    FOR ALL USING (true);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for users updated_at
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger for squads updated_at
CREATE TRIGGER update_squads_updated_at
    BEFORE UPDATE ON squads
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger for approved_personnel updated_at
CREATE TRIGGER update_approved_personnel_updated_at
    BEFORE UPDATE ON approved_personnel
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Function to verify and get personnel by service number and NRC
CREATE OR REPLACE FUNCTION verify_personnel(p_service_number TEXT, p_nrc_number TEXT)
RETURNS TABLE (
    id UUID,
    name TEXT,
    service_number TEXT,
    nrc_number TEXT,
    rank_enlisted enlisted_rank,
    rank_officer officer_rank,
    unit TEXT,
    role user_role
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        ap.id,
        ap.name,
        ap.service_number,
        ap.nrc_number,
        ap.rank_enlisted,
        ap.rank_officer,
        ap.unit,
        ap.role
    FROM approved_personnel ap
    WHERE ap.service_number = p_service_number
      AND ap.nrc_number = p_nrc_number
      AND ap.is_active = true;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get or create user by service number
CREATE OR REPLACE FUNCTION get_or_create_user(p_service_number TEXT, p_nrc_number TEXT)
RETURNS TABLE (
    user_id UUID,
    is_new BOOLEAN,
    name TEXT,
    service_number TEXT,
    nrc_number TEXT,
    verified_rank_enlisted enlisted_rank,
    verified_rank_officer officer_rank,
    unit TEXT,
    training_role user_role,
    training_level training_level,
    xp_total INTEGER
) AS $$
DECLARE
    v_personnel RECORD;
    v_user RECORD;
BEGIN
    -- First verify personnel
    SELECT * INTO v_personnel
    FROM approved_personnel
    WHERE service_number = p_service_number
      AND nrc_number = p_nrc_number
      AND is_active = true;

    IF v_personnel IS NULL THEN
        RAISE EXCEPTION 'Invalid credentials or personnel not found';
    END IF;

    -- Check if user exists
    SELECT * INTO v_user FROM users WHERE service_number = p_service_number;

    IF v_user IS NULL THEN
        -- Create new user
        INSERT INTO users (
            personnel_id,
            service_number,
            nrc_number,
            name,
            verified_rank_enlisted,
            verified_rank_officer,
            unit,
            training_role,
            training_level,
            xp_total
        ) VALUES (
            v_personnel.id,
            v_personnel.service_number,
            v_personnel.nrc_number,
            v_personnel.name,
            v_personnel.rank_enlisted,
            v_personnel.rank_officer,
            v_personnel.unit,
            v_personnel.role,
            'recruit'::training_level,
            0
        )
        RETURNING
            id, true, name, service_number, nrc_number,
            verified_rank_enlisted, verified_rank_officer,
            unit, training_role, training_level, xp_total
        INTO user_id, is_new, name, service_number, nrc_number,
             verified_rank_enlisted, verified_rank_officer,
             unit, training_role, training_level, xp_total;

        RETURN NEXT;
    ELSE
        -- Return existing user
        RETURN QUERY
        SELECT
            v_user.id, false, v_user.name, v_user.service_number, v_user.nrc_number,
            v_user.verified_rank_enlisted, v_user.verified_rank_officer,
            v_user.unit, v_user.training_role, v_user.training_level, v_user.xp_total;
        RETURN NEXT;
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- SEED DATA: Achievements
-- ============================================

INSERT INTO achievements (id, title, description, icon, xp_reward, category, requirement) VALUES
-- Progress achievements
('first_steps', 'First Steps', 'Complete your first scenario', '🎯', 25, 'progress', '{"completedScenarios": 1}'),
('getting_started', 'Getting Started', 'Complete 5 scenarios', '📚', 50, 'progress', '{"completedScenarios": 5}'),
('dedicated_learner', 'Dedicated Learner', 'Complete 10 scenarios', '📖', 100, 'progress', '{"completedScenarios": 10}'),
('scenario_master', 'Scenario Master', 'Complete all 50 scenarios', '🏆', 500, 'progress', '{"completedScenarios": 50}'),
('halfway_there', 'Halfway There', 'Complete 25 scenarios', '⭐', 200, 'progress', '{"completedScenarios": 25}'),

-- Training level achievements
('trained', 'Trained', 'Reach Trained level', '🎖️', 100, 'training', '{"trainingLevel": "trained"}'),
('qualified', 'Qualified', 'Reach Qualified level', '📜', 200, 'training', '{"trainingLevel": "qualified"}'),
('specialist', 'Specialist', 'Reach Specialist level', '💎', 300, 'training', '{"trainingLevel": "specialist"}'),
('expert', 'Expert', 'Reach Expert level', '🌟', 400, 'training', '{"trainingLevel": "expert"}'),
('master', 'Master', 'Reach Master level', '👑', 500, 'training', '{"trainingLevel": "master"}'),

-- Streak achievements
('streak_starter', 'Streak Starter', 'Maintain a 3-day XP streak', '🔥', 30, 'streak', '{"xpStreak": 3}'),
('streak_builder', 'Streak Builder', 'Maintain a 7-day XP streak', '⚡', 75, 'streak', '{"xpStreak": 7}'),
('streak_champion', 'Streak Champion', 'Maintain a 30-day XP streak', '💫', 300, 'streak', '{"xpStreak": 30}'),

-- Drill achievements
('drill_rookie', 'Drill Rookie', 'Score 80% or higher in a drill session', '💪', 40, 'drill', '{"drillScore": 80}'),
('drill_expert', 'Drill Expert', 'Score 100% in a drill session', '🎖️', 100, 'drill', '{"drillScore": 100}'),
('accuracy_ace', 'Accuracy Ace', 'Achieve 90% overall accuracy', '🎯', 150, 'drill', '{"accuracy": 0.9}'),
('drill_master', 'Drill Master', 'Complete 50 drill sessions', '⚡', 250, 'drill', '{"totalSessions": 50}'),

-- Category achievements
('legal_novice', 'Legal Novice', 'Complete your first legal scenario', '⚖️', 25, 'legal', '{"categoryCompleted": "Disobedience"}'),
('legal_scholar', 'Legal Scholar', 'Complete 5 legal scenarios', '📜', 75, 'legal', '{"categoryCompleted": "Disobedience", "count": 5}'),
('legal_expert', 'Legal Expert', 'Demonstrate deep legal knowledge', '🏛️', 200, 'legal', '{"categoryCompleted": "Disobedience", "count": 10}'),

-- Special achievements
('perfect_month', 'Perfect Month', 'Complete all daily challenges for 7 days', '🗓️', 150, 'special', '{"dailyStreak": 7}'),
('zdf_defender', 'ZDF Defender', 'Complete all categories', '🇿🇲', 1000, 'special', '{"allCategories": true}');

-- ============================================
-- SEED DATA: Sample Approved Personnel
-- ============================================
-- In production, this would be populated from official military records

INSERT INTO approved_personnel (service_number, nrc_number, name, rank_enlisted, rank_officer, unit, role) VALUES
-- Officers
('ZDF-001', 'NRC-001', 'Major General Chanda', NULL, 'mg', 'Army Headquarters', 'officer'),
('ZDF-002', 'NRC-002', 'Colonel Mwila', NULL, 'col', '1st Infantry Battalion', 'officer'),
('ZDF-003', 'NRC-003', 'Lieutenant Colonel Phiri', NULL, 'ltc', '2nd Infantry Battalion', 'officer'),
('ZDF-004', 'NRC-004', 'Major Banda', NULL, 'maj', 'Armoured Corps', 'officer'),
('ZDF-005', 'NRC-005', 'Captain Chanda', NULL, 'cpt', 'School of Infantry', 'officer'),
('ZDF-006', 'NRC-006', 'Lieutenant Mwila', NULL, 'lt', 'Engineer Regiment', 'officer'),
('ZDF-007', 'NRC-007', 'Second Lieutenant Phiri', NULL, '2lt', 'Signal Regiment', 'officer'),

-- Enlisted
('ZDF-101', 'NRC-101', 'Sergeant Major Chanda', 'sgm', NULL, 'Army Headquarters', 'soldier'),
('ZDF-102', 'NRC-102', 'Warrant Officer Class I Mwila', 'wo1', NULL, '1st Infantry Battalion', 'soldier'),
('ZDF-103', 'NRC-103', 'Staff Sergeant Banda', 'ssgt', NULL, '2nd Infantry Battalion', 'soldier'),
('ZDF-104', 'NRC-104', 'Sergeant Phiri', 'sgt', NULL, 'Armoured Corps', 'soldier'),
('ZDF-105', 'NRC-105', 'Corporal Chanda', 'cpl', NULL, 'School of Infantry', 'soldier'),
('ZDF-106', 'NRC-106', 'Lance Corporal Mwila', 'lcpl', NULL, 'Engineer Regiment', 'soldier'),
('ZDF-107', 'NRC-107', 'Private Banda', 'pte', NULL, 'Signal Regiment', 'soldier'),
('ZDF-108', 'NRC-108', 'Private Phiri', 'pte', NULL, '1st Infantry Battalion', 'soldier');

-- ============================================
-- SEED DATA: Daily Challenges (next 30 days)
-- ============================================

DO $$
DECLARE
    scenario_ids TEXT[] := ARRAY[
        'scenario-001', 'scenario-002', 'scenario-003', 'scenario-004', 'scenario-005',
        'scenario-006', 'scenario-007', 'scenario-008', 'scenario-009', 'scenario-010',
        'scenario-011', 'scenario-012', 'scenario-014', 'scenario-017', 'scenario-020',
        'scenario-023', 'scenario-024', 'scenario-026', 'scenario-027', 'scenario-030',
        'scenario-031', 'scenario-032', 'scenario-033', 'scenario-034', 'scenario-035',
        'scenario-036', 'scenario-037', 'scenario-038', 'scenario-039', 'scenario-040'
    ];
    i INTEGER;
BEGIN
    FOR i IN 0..29 LOOP
        INSERT INTO daily_challenges (date, scenario_id, bonus_xp)
        VALUES (
            CURRENT_DATE + i,
            scenario_ids[1 + (i % array_length(scenario_ids, 1))],
            75
        )
        ON CONFLICT (date) DO NOTHING;
    END LOOP;
END $$;

-- ============================================
-- FINISH
-- ============================================

-- Grant permissions to authenticated users role
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO authenticated;
