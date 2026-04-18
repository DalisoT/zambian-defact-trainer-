-- Complete standalone setup - run this once

BEGIN;

-- Types (IF NOT EXISTS to handle re-runs)
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('officer', 'soldier');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE enlisted_rank AS ENUM ('pte', 'lcpl', 'cpl', 'sgt', 'ssgt', 'wo2', 'wo1', 'asm');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE officer_rank AS ENUM ('2lt', 'lt', 'cpt', 'maj', 'ltc', 'col', 'brig', 'mg', 'ltgen', 'gen');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE training_level AS ENUM ('recruit', 'trained', 'qualified', 'specialist', 'expert', 'master');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

-- Approved Personnel table (IF NOT EXISTS)
CREATE TABLE IF NOT EXISTS approved_personnel (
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

-- Users table (IF NOT EXISTS)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    personnel_id UUID REFERENCES approved_personnel(id),
    service_number TEXT NOT NULL,
    nrc_number TEXT NOT NULL,
    name TEXT NOT NULL,
    verified_rank_enlisted enlisted_rank,
    verified_rank_officer officer_rank,
    unit TEXT NOT NULL,
    training_role user_role NOT NULL DEFAULT 'soldier',
    training_level training_level NOT NULL DEFAULT 'recruit',
    xp_total INTEGER NOT NULL DEFAULT 0,
    xp_streak INTEGER NOT NULL DEFAULT 0,
    last_login_date DATE,
    consecutive_failures JSONB DEFAULT '{}',
    failure_cooldown_until JSONB DEFAULT '{}',
    completed_scenarios TEXT[] DEFAULT '{}',
    achievements TEXT[] DEFAULT '{}',
    drill_stats JSONB DEFAULT '{"totalSessions": 0, "highScore": 0, "totalCorrect": 0, "totalAnswered": 0}',
    trust_level TEXT DEFAULT 'reliable',
    trust_score INTEGER DEFAULT 50,
    settings JSONB DEFAULT '{"fontSize": 100, "theme": "dark", "reducedMotion": false, "soundEnabled": true}',
    email TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(service_number),
    UNIQUE(nrc_number)
);

-- Insert your credentials
INSERT INTO approved_personnel (service_number, nrc_number, name, rank_enlisted, rank_officer, unit, role)
VALUES ('106759', '509122/10/1', 'Richard Tembo', 'pte', NULL, 'ZDF Unit', 'soldier')
ON CONFLICT (service_number) DO UPDATE SET
    nrc_number = EXCLUDED.nrc_number,
    name = EXCLUDED.name,
    updated_at = NOW();

COMMIT;
