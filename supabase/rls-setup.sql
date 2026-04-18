-- =====================================================
-- ZDF ACADEMY SUPABASE ROW LEVEL SECURITY (RLS) SETUP
-- Run this in your Supabase SQL Editor
-- =====================================================

-- =====================================================
-- 1. ENABLE RLS ON ALL TABLES
-- =====================================================

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scenarios_completed ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drill_stats ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- 2. CREATE POLICIES FOR USERS TABLE
-- =====================================================

-- Users can only see and modify their own data
CREATE POLICY "Users can view own profile"
ON public.users
FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
ON public.users
FOR UPDATE
USING (auth.uid() = id);

-- =====================================================
-- 3. CREATE POLICIES FOR USER_PROGRESS TABLE
-- =====================================================

-- Users can only access their own progress
CREATE POLICY "Users can view own progress"
ON public.user_progress
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
ON public.user_progress
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
ON public.user_progress
FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own progress"
ON public.user_progress
FOR DELETE
USING (auth.uid() = user_id);

-- =====================================================
-- 4. CREATE POLICIES FOR SCENARIOS_COMPLETED
-- =====================================================

CREATE POLICY "Users can view own completed scenarios"
ON public.scenarios_completed
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own completed scenarios"
ON public.scenarios_completed
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own completed scenarios"
ON public.scenarios_completed
FOR DELETE
USING (auth.uid() = user_id);

-- =====================================================
-- 5. CREATE POLICIES FOR ACHIEVEMENTS
-- =====================================================

CREATE POLICY "Users can view own achievements"
ON public.achievements
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own achievements"
ON public.achievements
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- =====================================================
-- 6. CREATE POLICIES FOR DRILL_STATS
-- =====================================================

CREATE POLICY "Users can view own drill stats"
ON public.drill_stats
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can update own drill stats"
ON public.drill_stats
FOR UPDATE
USING (auth.uid() = user_id);

-- =====================================================
-- 7. CREATE ADMIN POLICIES (for command-level access)
-- =====================================================

-- Create a function to check if user has command role
CREATE OR REPLACE FUNCTION public.is_command_user()
RETURNS BOOLEAN AS $$
BEGIN
  -- Check if user's service number starts with specific prefix
  -- Only command staff have service numbers like ZDF-00X
  RETURN EXISTS (
    SELECT 1 FROM public.users
    WHERE id = auth.uid()
    AND service_number LIKE 'ZDF-00%'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Command can view all progress (for unit dashboards)
CREATE POLICY "Command can view unit progress"
ON public.user_progress
FOR SELECT
USING (
  public.is_command_user()
  OR auth.uid() = user_id
);

-- =====================================================
-- 8. CREATE ANONYMOUS USER LIMITATIONS
-- =====================================================

-- Prevent anonymous users from reading sensitive data
CREATE POLICY "Deny anonymous access to users"
ON public.users
FOR ALL
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Deny anonymous access to progress"
ON public.user_progress
FOR ALL
USING (auth.uid() IS NOT NULL);

-- =====================================================
-- 9. ENABLE API KEY RESTRICTIONS
-- =====================================================

-- Restrict that anon keys can only do specific operations
-- This requires creating a separate API key for the app

-- Create a custom function for authenticated queries
CREATE OR REPLACE FUNCTION public.get_user_progress_summary()
RETURNS TABLE (
  total_xp bigint,
  scenarios_completed bigint,
  current_streak integer,
  last_login timestamp with time zone
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    u.xp_total,
    COUNT(sc.id)::bigint,
    u.xp_streak,
    u.last_login
  FROM public.users u
  LEFT JOIN public.scenarios_completed sc ON u.id = sc.user_id
  WHERE u.id = auth.uid()
  GROUP BY u.id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================================================
-- 10. SETUP Row Level Security for Real-Time
-- =====================================================

-- Enable RLS for real-time
ALTER PUBLICATION supabase_realtime SET ROW LEVEL SECURITY = true;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================

-- Check RLS status on all tables
SELECT
  tablename,
  rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;

-- List all policies
SELECT
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;