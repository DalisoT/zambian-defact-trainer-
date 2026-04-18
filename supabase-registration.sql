-- ============================================
-- REGISTRATION UPDATES - Run after main schema
-- NOTE: Types (enums) already exist in main schema
-- ============================================

-- ============================================
-- FUNCTION: Register new personnel (for self-registration or admin adding users)
-- ============================================

CREATE OR REPLACE FUNCTION register_personnel(
    p_service_number TEXT,
    p_nrc_number TEXT,
    p_name TEXT,
    p_rank_enlisted enlisted_rank DEFAULT NULL,
    p_rank_officer officer_rank DEFAULT NULL,
    p_unit TEXT DEFAULT 'ZDF Unit',
    p_role user_role DEFAULT 'soldier'
)
RETURNS TABLE (
    id UUID,
    service_number TEXT,
    nrc_number TEXT,
    name TEXT,
    role user_role
) AS $$
DECLARE
    v_id UUID;
BEGIN
    -- Check if service number already exists
    IF EXISTS (SELECT 1 FROM approved_personnel WHERE service_number = p_service_number) THEN
        RAISE EXCEPTION 'Service number % already exists', p_service_number;
    END IF;

    -- Check if NRC already exists
    IF EXISTS (SELECT 1 FROM approved_personnel WHERE nrc_number = p_nrc_number) THEN
        RAISE EXCEPTION 'NRC number % already exists', p_nrc_number;
    END IF;

    -- Insert new personnel
    INSERT INTO approved_personnel (
        service_number,
        nrc_number,
        name,
        rank_enlisted,
        rank_officer,
        unit,
        role
    ) VALUES (
        p_service_number,
        p_nrc_number,
        p_name,
        p_rank_enlisted,
        p_rank_officer,
        p_unit,
        p_role
    )
    RETURNING id, service_number, nrc_number, name, role
    INTO id, service_number, nrc_number, name, role;

    RETURN NEXT;

    RETURN;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- FUNCTION: Auto-create user on first login (enhanced version)
-- ============================================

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
    v_today DATE := CURRENT_DATE;
BEGIN
    -- First verify personnel exists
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
            xp_total,
            last_login_date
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
            25, -- First login bonus XP
            v_today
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
        -- Existing user - update last login and apply daily bonus if new day
        IF v_user.last_login_date IS DISTINCT FROM v_today THEN
            UPDATE users
            SET
                last_login_date = v_today,
                xp_total = xp_total + 25, -- Daily login bonus
                xp_streak = xp_streak + 1,
                updated_at = NOW()
            WHERE id = v_user.id;

            -- Return updated user
            SELECT *, true AS is_new INTO v_user
            FROM users WHERE id = v_user.id;
        ELSE
            v_user.is_new := false;
        END IF;

        RETURN QUERY
        SELECT
            v_user.id, v_user.is_new, v_user.name, v_user.service_number, v_user.nrc_number,
            v_user.verified_rank_enlisted, v_user.verified_rank_officer,
            v_user.unit, v_user.training_role, v_user.training_level, v_user.xp_total;
        RETURN NEXT;
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- SEED DATA: Insert your credentials
-- ============================================

INSERT INTO approved_personnel (service_number, nrc_number, name, rank_enlisted, rank_officer, unit, role)
VALUES ('106759', '509122/10/1', 'Richard Tembo', 'pte', NULL, 'ZDF Unit', 'soldier')
ON CONFLICT (service_number) DO UPDATE SET
    nrc_number = EXCLUDED.nrc_number,
    name = EXCLUDED.name,
    updated_at = NOW();

-- ============================================
-- Grant execute permission on new functions
-- ============================================

GRANT EXECUTE ON FUNCTION register_personnel TO authenticated;
GRANT EXECUTE ON FUNCTION get_or_create_user TO authenticated;
