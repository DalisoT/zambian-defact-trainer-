-- Minimal snippet - run AFTER main schema

-- Your credentials
INSERT INTO approved_personnel (service_number, nrc_number, name, rank_enlisted, rank_officer, unit, role)
VALUES ('106759', '509122/10/1', 'Richard Tembo', 'pte', NULL, 'ZDF Unit', 'soldier')
ON CONFLICT (service_number) DO UPDATE SET
    nrc_number = EXCLUDED.nrc_number,
    name = EXCLUDED.name,
    updated_at = NOW();

-- Register function
CREATE OR REPLACE FUNCTION register_personnel(
    p_service_number TEXT,
    p_nrc_number TEXT,
    p_name TEXT,
    p_rank_enlisted enlisted_rank DEFAULT NULL,
    p_rank_officer officer_rank DEFAULT NULL,
    p_unit TEXT DEFAULT 'ZDF Unit',
    p_role user_role DEFAULT 'soldier'
)
RETURNS TABLE (id UUID, service_number TEXT, nrc_number TEXT, name TEXT, role user_role) AS $$
BEGIN
    IF EXISTS (SELECT 1 FROM approved_personnel WHERE service_number = p_service_number) THEN
        RAISE EXCEPTION 'Service number already exists';
    END IF;
    INSERT INTO approved_personnel (service_number, nrc_number, name, rank_enlisted, rank_officer, unit, role)
    VALUES (p_service_number, p_nrc_number, p_name, p_rank_enlisted, p_rank_officer, p_unit, p_role)
    RETURNING id, service_number, nrc_number, name, role INTO id, service_number, nrc_number, name, role;
    RETURN NEXT;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

GRANT EXECUTE ON FUNCTION register_personnel TO authenticated;
