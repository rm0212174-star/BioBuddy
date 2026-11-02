-- ==============================================================================
-- BioBuddy — Production Clean Points, XP, and Accuracy Reset
-- Project URL: https://ydcksomyjcgpkytgafzn.supabase.co
-- Description: Cleanly resets all student and admin points, XP, and accumulated
--              accuracy statistics to 0 while preserving all 17 authentic accounts,
--              user IDs, email verification statuses, and historical quiz attempts.
-- Instructions: Run directly in Supabase Dashboard SQL Editor if desired.
-- ==============================================================================

-- 1. Reset all learning_progress balances and derived accuracy aggregates to zero
UPDATE public.learning_progress
SET
  lifetime_points = 0,
  weekly_points = 0,
  quizzes_completed = 0,
  quizzes_correct = 0,
  quizzes_total_questions = 0,
  streak_days = 1,
  updated_at = NOW();

-- 2. Verification Query: Confirm all balances and aggregates are exactly zero
SELECT
  COUNT(*) AS total_rows,
  COUNT(*) FILTER (WHERE lifetime_points > 0) AS nonzero_lifetime_points,
  COUNT(*) FILTER (WHERE weekly_points > 0) AS nonzero_weekly_points,
  COUNT(*) FILTER (WHERE quizzes_completed > 0) AS nonzero_quizzes_completed,
  COUNT(*) FILTER (WHERE quizzes_correct > 0) AS nonzero_quizzes_correct,
  COUNT(*) FILTER (WHERE quizzes_total_questions > 0) AS nonzero_quizzes_total_questions
FROM public.learning_progress;

-- 3. Verification Query: Confirm all authentic student accounts are preserved
SELECT COUNT(*) AS total_auth_users FROM auth.users;
SELECT COUNT(*) AS total_profiles FROM public.profiles;
