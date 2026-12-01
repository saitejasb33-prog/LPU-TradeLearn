-- ============================================================
-- LPU TradeLearn — Complete Supabase PostgreSQL Schema (V44)
-- Authoritative Database for User Profiles, Trading, Learning,
-- Skills, Journal, Strategies, and Automated Bug Reports
-- ============================================================

-- Enable required PostgreSQL extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- 0. CRITICAL: REMOVE AUTOMATIC AUTH TRIGGER (Section 7)
-- Automatic triggers on auth.users cause unpredictable provisioning
-- and conflate Signup vs Login intents.
-- All provisioning is handled explicitly via atomic RPC ensure_user_account().
-- ============================================================
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();

-- ============================================================
-- 1. PROFILES TABLE (V44 Section 13, 14, 20)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  display_name TEXT,
  experience_level TEXT CHECK (experience_level IN ('BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'NOT_SURE') OR experience_level IS NULL),
  onboarding_completed BOOLEAN DEFAULT FALSE NOT NULL,
  language TEXT DEFAULT 'en' NOT NULL,
  theme TEXT DEFAULT 'dark' NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Grants on public.profiles (strictly NO SELECT for anon — profiles are private)
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.profiles TO authenticated;

DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
CREATE POLICY "Users can insert own profile"
  ON public.profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- ============================================================
-- 2. PAPER TRADING ACCOUNTS (V44 Section 21, 22)
-- Exactly one paper account per user, starting balance ₹100,000
-- ============================================================
CREATE TABLE IF NOT EXISTS public.paper_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  starting_balance NUMERIC(15, 2) DEFAULT 100000.00 NOT NULL,
  available_cash NUMERIC(15, 2) DEFAULT 100000.00 NOT NULL,
  portfolio_value NUMERIC(15, 2) DEFAULT 100000.00 NOT NULL,
  invested_value NUMERIC(15, 2) DEFAULT 0.00 NOT NULL,
  realized_pnl NUMERIC(15, 2) DEFAULT 0.00 NOT NULL,
  unrealized_pnl NUMERIC(15, 2) DEFAULT 0.00 NOT NULL,
  total_pnl NUMERIC(15, 2) DEFAULT 0.00 NOT NULL,
  total_trades INT DEFAULT 0 NOT NULL,
  winning_trades INT DEFAULT 0 NOT NULL,
  losing_trades INT DEFAULT 0 NOT NULL,
  win_rate NUMERIC(5, 2) DEFAULT 0.00 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.paper_accounts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own paper account" ON public.paper_accounts;
CREATE POLICY "Users can access own paper account" ON public.paper_accounts FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- 3. ACCOUNT LEDGER (V44 Section 17, 18, 19)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.account_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  amount NUMERIC(15, 2) NOT NULL,
  balance NUMERIC(15, 2) NOT NULL,
  description TEXT,
  reference_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.account_ledger ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own ledger entries" ON public.account_ledger;
CREATE POLICY "Users can access own ledger entries" ON public.account_ledger FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- 4. ORDERS & POSITIONS & TRADES (V44 Section 17, 18, 19, 22)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  symbol TEXT NOT NULL,
  side TEXT NOT NULL CHECK (side IN ('BUY', 'SELL')),
  type TEXT NOT NULL CHECK (type IN ('MARKET', 'LIMIT', 'STOP')),
  quantity NUMERIC(15, 4) NOT NULL,
  price NUMERIC(15, 2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'FILLED', 'CANCELLED', 'REJECTED')),
  stop_loss NUMERIC(15, 2),
  take_profit NUMERIC(15, 2),
  filled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own orders" ON public.orders;
CREATE POLICY "Users can access own orders" ON public.orders FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.positions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  symbol TEXT NOT NULL,
  side TEXT NOT NULL CHECK (side IN ('LONG', 'SHORT')),
  quantity NUMERIC(15, 4) NOT NULL,
  average_entry_price NUMERIC(15, 2) NOT NULL,
  current_price NUMERIC(15, 2) NOT NULL,
  unrealized_pnl NUMERIC(15, 2) DEFAULT 0.00 NOT NULL,
  stop_loss NUMERIC(15, 2),
  take_profit NUMERIC(15, 2),
  opened_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.positions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own positions" ON public.positions;
CREATE POLICY "Users can access own positions" ON public.positions FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.trades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  symbol TEXT NOT NULL,
  side TEXT NOT NULL CHECK (side IN ('LONG', 'SHORT', 'BUY', 'SELL')),
  quantity NUMERIC(15, 4) NOT NULL,
  entry_price NUMERIC(15, 2) NOT NULL,
  exit_price NUMERIC(15, 2) NOT NULL,
  pnl NUMERIC(15, 2) NOT NULL,
  pnl_percentage NUMERIC(8, 4) NOT NULL,
  entry_time TIMESTAMPTZ NOT NULL,
  exit_time TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  exit_reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.trades ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own trades" ON public.trades;
CREATE POLICY "Users can access own trades" ON public.trades FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- 5. JOURNAL ENTRIES (V44 Section 17, 18, 19)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.journal_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  trade_id TEXT,
  symbol TEXT NOT NULL,
  side TEXT NOT NULL,
  entry_price NUMERIC(15, 2),
  exit_price NUMERIC(15, 2),
  pnl NUMERIC(15, 2),
  notes TEXT,
  mistake_tags JSONB DEFAULT '[]'::jsonb,
  emotional_state TEXT,
  screenshot_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.journal_entries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own journal entries" ON public.journal_entries;
CREATE POLICY "Users can access own journal entries" ON public.journal_entries FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- 6. STRATEGIES & BACKTESTS (V44 Section 17, 18, 19)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.strategies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  rules JSONB DEFAULT '[]'::jsonb,
  timeframe TEXT DEFAULT '5m',
  risk_reward_ratio NUMERIC(5, 2) DEFAULT 2.00,
  is_active BOOLEAN DEFAULT TRUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.strategies ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own strategies" ON public.strategies;
CREATE POLICY "Users can access own strategies" ON public.strategies FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.backtests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  strategy_id UUID REFERENCES public.strategies(id) ON DELETE SET NULL,
  symbol TEXT NOT NULL,
  timeframe TEXT NOT NULL,
  start_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ NOT NULL,
  metrics JSONB DEFAULT '{}'::jsonb,
  trades JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.backtests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own backtests" ON public.backtests;
CREATE POLICY "Users can access own backtests" ON public.backtests FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- 7. LEARNING ACADEMY (V44 Section 17, 23)
-- Global modules & user progress
-- ============================================================
CREATE TABLE IF NOT EXISTS public.courses (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  level TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.modules (
  id TEXT PRIMARY KEY,
  course_id TEXT REFERENCES public.courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  order_index INT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.lessons (
  id TEXT PRIMARY KEY,
  module_id TEXT REFERENCES public.modules(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  order_index INT NOT NULL,
  content JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.questions (
  id TEXT PRIMARY KEY,
  lesson_id TEXT REFERENCES public.lessons(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  options JSONB DEFAULT '[]'::jsonb,
  correct_answer TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.user_lesson_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  completed BOOLEAN DEFAULT FALSE NOT NULL,
  score NUMERIC(5, 2) DEFAULT 0.00,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, lesson_id)
);

ALTER TABLE public.user_lesson_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own lesson progress" ON public.user_lesson_progress;
CREATE POLICY "Users can access own lesson progress" ON public.user_lesson_progress FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  score NUMERIC(5, 2) NOT NULL,
  answers JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own quiz attempts" ON public.quiz_attempts;
CREATE POLICY "Users can access own quiz attempts" ON public.quiz_attempts FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.user_skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  skill_name TEXT NOT NULL,
  score INT DEFAULT 0 NOT NULL,
  level TEXT DEFAULT 'BEGINNER',
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, skill_name)
);

ALTER TABLE public.user_skills ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own skills" ON public.user_skills;
CREATE POLICY "Users can access own skills" ON public.user_skills FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- 8. CHART TRAINING & DRILLS (V44 Section 17, 24)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.chart_exercises (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  level TEXT NOT NULL,
  category TEXT NOT NULL,
  candles JSONB DEFAULT '[]'::jsonb,
  solution JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.chart_exercise_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  exercise_id TEXT NOT NULL,
  score NUMERIC(5, 2) NOT NULL,
  user_prediction JSONB DEFAULT '{}'::jsonb,
  completed_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.chart_exercise_attempts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own exercise attempts" ON public.chart_exercise_attempts;
CREATE POLICY "Users can access own exercise attempts" ON public.chart_exercise_attempts FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.training_scenarios (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  level TEXT NOT NULL,
  description TEXT,
  candles JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.scenario_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  scenario_id TEXT NOT NULL,
  outcome TEXT,
  pnl NUMERIC(15, 2),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.scenario_attempts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own scenario attempts" ON public.scenario_attempts;
CREATE POLICY "Users can access own scenario attempts" ON public.scenario_attempts FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.training_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  recommended_level TEXT NOT NULL,
  active_modules JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.training_plans ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own training plan" ON public.training_plans;
CREATE POLICY "Users can access own training plan" ON public.training_plans FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.skill_recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  recommendations JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.skill_recommendations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own recommendations" ON public.skill_recommendations;
CREATE POLICY "Users can access own recommendations" ON public.skill_recommendations FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.daily_drills (
  id TEXT PRIMARY KEY,
  drill_date DATE NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT,
  candles JSONB DEFAULT '[]'::jsonb,
  question TEXT NOT NULL,
  options JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.user_daily_drills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  drill_id TEXT NOT NULL,
  score INT DEFAULT 0 NOT NULL,
  completed BOOLEAN DEFAULT TRUE NOT NULL,
  completed_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, drill_id)
);

ALTER TABLE public.user_daily_drills ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own daily drills" ON public.user_daily_drills;
CREATE POLICY "Users can access own daily drills" ON public.user_daily_drills FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- 9. TRADER SKILL ENGINE & REVIEWS (V44 Section 17)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.trader_skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  overall_skill_score INT DEFAULT 0 NOT NULL,
  execution_score INT DEFAULT 0 NOT NULL,
  risk_management_score INT DEFAULT 0 NOT NULL,
  psychology_score INT DEFAULT 0 NOT NULL,
  market_structure_score INT DEFAULT 0 NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.trader_skills ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own trader skills" ON public.trader_skills;
CREATE POLICY "Users can access own trader skills" ON public.trader_skills FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.skill_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  declared_level TEXT,
  verified_level TEXT,
  score INT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.skill_assessments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own skill assessments" ON public.skill_assessments;
CREATE POLICY "Users can access own skill assessments" ON public.skill_assessments FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.trade_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  trade_id TEXT NOT NULL,
  quality_score INT DEFAULT 0,
  coach_feedback TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.trade_reviews ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own trade reviews" ON public.trade_reviews;
CREATE POLICY "Users can access own trade reviews" ON public.trade_reviews FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.process_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  score INT NOT NULL,
  checklist JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.process_scores ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own process scores" ON public.process_scores;
CREATE POLICY "Users can access own process scores" ON public.process_scores FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.mistake_patterns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  tag TEXT NOT NULL,
  frequency INT DEFAULT 1 NOT NULL,
  last_occurred_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.mistake_patterns ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own mistake patterns" ON public.mistake_patterns;
CREATE POLICY "Users can access own mistake patterns" ON public.mistake_patterns FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.weekly_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  week_start DATE NOT NULL,
  total_trades INT DEFAULT 0,
  net_pnl NUMERIC(15, 2) DEFAULT 0.00,
  summary TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.weekly_reviews ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own weekly reviews" ON public.weekly_reviews;
CREATE POLICY "Users can access own weekly reviews" ON public.weekly_reviews FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  badge_key TEXT NOT NULL,
  badge_name TEXT NOT NULL,
  earned_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, badge_key)
);

ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own achievements" ON public.achievements;
CREATE POLICY "Users can access own achievements" ON public.achievements FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.psychology_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  trigger_reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.psychology_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can access own psychology events" ON public.psychology_events;
CREATE POLICY "Users can access own psychology events" ON public.psychology_events FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- 10. BUG REPORTS TABLE (V44 Section 17, 27, 28)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.bug_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  reference_id TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  severity TEXT NOT NULL,
  steps_to_reproduce TEXT,
  expected_result TEXT,
  actual_result TEXT,
  screenshot_url TEXT,
  current_page TEXT DEFAULT 'app',
  device TEXT,
  browser TEXT,
  operating_system TEXT,
  screen_width INT,
  screen_height INT,
  language TEXT DEFAULT 'en',
  theme TEXT DEFAULT 'dark',
  experience_level TEXT,
  app_version TEXT DEFAULT 'v44.0.0',
  status TEXT DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'IN_REVIEW', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'DUPLICATE')),
  email_sent BOOLEAN DEFAULT FALSE NOT NULL,
  email_sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.bug_reports ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can insert bug reports" ON public.bug_reports;
CREATE POLICY "Users can insert bug reports" ON public.bug_reports FOR INSERT
  WITH CHECK (auth.uid() = user_id OR auth.uid() IS NULL);

DROP POLICY IF EXISTS "Users can view own bug reports" ON public.bug_reports;
CREATE POLICY "Users can view own bug reports" ON public.bug_reports FOR SELECT
  USING (auth.uid() = user_id);

-- ============================================================
-- 11. CATALOG TABLES PUBLIC READ POLICIES
-- ============================================================
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read courses" ON public.courses;
CREATE POLICY "Public read courses" ON public.courses FOR SELECT USING (true);

ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read modules" ON public.modules;
CREATE POLICY "Public read modules" ON public.modules FOR SELECT USING (true);

ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read lessons" ON public.lessons;
CREATE POLICY "Public read lessons" ON public.lessons FOR SELECT USING (true);

ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read questions" ON public.questions;
CREATE POLICY "Public read questions" ON public.questions FOR SELECT USING (true);

ALTER TABLE public.chart_exercises ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read chart exercises" ON public.chart_exercises;
CREATE POLICY "Public read chart exercises" ON public.chart_exercises FOR SELECT USING (true);

ALTER TABLE public.training_scenarios ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read training scenarios" ON public.training_scenarios;
CREATE POLICY "Public read training scenarios" ON public.training_scenarios FOR SELECT USING (true);

ALTER TABLE public.daily_drills ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read daily drills" ON public.daily_drills;
CREATE POLICY "Public read daily drills" ON public.daily_drills FOR SELECT USING (true);

-- ============================================================
-- 12. ATOMIC USER PROVISIONING & AUTH INTENT (V50)
--
-- Replaces the blind auth.users AFTER INSERT trigger.
-- The trigger is dropped so that a user who clicks "Log In" with an un-registered
-- Google account does NOT get a profile prematurely created.
-- ============================================================
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE OR REPLACE FUNCTION public.handle_user_auth_intent(p_intent TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id UUID;
  v_profile_exists BOOLEAN;
  v_email TEXT;
  v_name TEXT;
  v_avatar TEXT;
BEGIN
  v_user_id := auth.uid();
  IF v_user_id IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'UNAUTHENTICATED', 'code', 'UNAUTHENTICATED');
  END IF;

  SELECT EXISTS(SELECT 1 FROM public.profiles WHERE id = v_user_id) INTO v_profile_exists;

  -- Intent: LOG IN
  IF p_intent = 'login' THEN
    IF NOT v_profile_exists THEN
      RETURN jsonb_build_object(
        'success', false,
        'code', 'ACCOUNT_NOT_FOUND',
        'message', 'No LPU TradeLearn account found. Please use Create Account with Google.'
      );
    ELSE
      RETURN jsonb_build_object(
        'success', true,
        'is_new_user', false,
        'code', 'LOGIN_SUCCESS'
      );
    END IF;

  -- Intent: CREATE ACCOUNT (SIGNUP)
  ELSIF p_intent = 'signup' THEN
    IF v_profile_exists THEN
      RETURN jsonb_build_object(
        'success', false,
        'code', 'ACCOUNT_EXISTS',
        'message', 'Account already exists. Please use Log In with Google.'
      );
    ELSE
      -- Atomically provision new profile and paper account
      SELECT 
        email,
        COALESCE(raw_user_meta_data->>'full_name', raw_user_meta_data->>'name', split_part(email, '@', 1)),
        COALESCE(raw_user_meta_data->>'avatar_url', raw_user_meta_data->>'picture', NULL)
      INTO v_email, v_name, v_avatar
      FROM auth.users
      WHERE id = v_user_id;

      INSERT INTO public.profiles (
        id, email, display_name, avatar_url,
        language, theme, experience_level, onboarding_completed
      )
      VALUES (
        v_user_id, COALESCE(v_email, ''), COALESCE(v_name, 'Trader'), v_avatar,
        'en', 'dark', NULL, FALSE
      )
      ON CONFLICT (id) DO NOTHING;

      INSERT INTO public.paper_accounts (
        user_id,
        starting_balance, available_cash, portfolio_value,
        invested_value, realized_pnl, unrealized_pnl, total_pnl,
        total_trades, winning_trades, losing_trades, win_rate
      )
      VALUES (
        v_user_id,
        100000.00, 100000.00, 100000.00,
        0.00, 0.00, 0.00, 0.00,
        0, 0, 0, 0.00
      )
      ON CONFLICT (user_id) DO NOTHING;

      RETURN jsonb_build_object(
        'success', true,
        'is_new_user', true,
        'code', 'SIGNUP_SUCCESS'
      );
    END IF;

  -- Fallback / Session Restore / Default: Idempotent account assurance
  ELSE
    IF v_profile_exists THEN
      RETURN jsonb_build_object(
        'success', true,
        'is_new_user', false,
        'code', 'ACCOUNT_EXISTS'
      );
    ELSE
      SELECT 
        email,
        COALESCE(raw_user_meta_data->>'full_name', raw_user_meta_data->>'name', split_part(email, '@', 1)),
        COALESCE(raw_user_meta_data->>'avatar_url', raw_user_meta_data->>'picture', NULL)
      INTO v_email, v_name, v_avatar
      FROM auth.users
      WHERE id = v_user_id;

      INSERT INTO public.profiles (
        id, email, display_name, avatar_url,
        language, theme, experience_level, onboarding_completed
      )
      VALUES (
        v_user_id, COALESCE(v_email, ''), COALESCE(v_name, 'Trader'), v_avatar,
        'en', 'dark', NULL, FALSE
      )
      ON CONFLICT (id) DO NOTHING;

      INSERT INTO public.paper_accounts (
        user_id,
        starting_balance, available_cash, portfolio_value,
        invested_value, realized_pnl, unrealized_pnl, total_pnl,
        total_trades, winning_trades, losing_trades, win_rate
      )
      VALUES (
        v_user_id,
        100000.00, 100000.00, 100000.00,
        0.00, 0.00, 0.00, 0.00,
        0, 0, 0, 0.00
      )
      ON CONFLICT (user_id) DO NOTHING;

      RETURN jsonb_build_object(
        'success', true,
        'is_new_user', true,
        'code', 'ACCOUNT_PROVISIONED'
      );
    END IF;
  END IF;
END;
$$;

-- ============================================================
-- 13. ENSURE USER ACCOUNT RPC (Canonical public.profiles.id = auth.uid() check)
-- ============================================================
CREATE OR REPLACE FUNCTION public.ensure_user_account()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id UUID;
  v_profile_exists BOOLEAN;
  v_email TEXT;
  v_name TEXT;
  v_avatar TEXT;
BEGIN
  v_user_id := auth.uid();
  IF v_user_id IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'UNAUTHENTICATED');
  END IF;

  -- 1. Canonical lookup: public.profiles.id = auth.uid()
  -- (NEVER lookup by email, username, or display_name)
  SELECT EXISTS(SELECT 1 FROM public.profiles WHERE id = v_user_id) INTO v_profile_exists;

  IF v_profile_exists THEN
    RETURN jsonb_build_object(
      'success', true,
      'is_new_user', false
    );
  END IF;

  -- 2. Profile does NOT exist: atomically create profile & paper account
  SELECT 
    email,
    COALESCE(raw_user_meta_data->>'full_name', raw_user_meta_data->>'name', split_part(email, '@', 1)),
    COALESCE(raw_user_meta_data->>'avatar_url', raw_user_meta_data->>'picture', NULL)
  INTO v_email, v_name, v_avatar
  FROM auth.users
  WHERE id = v_user_id;

  INSERT INTO public.profiles (
    id, email, display_name, avatar_url,
    language, theme, experience_level, onboarding_completed
  )
  VALUES (
    v_user_id, COALESCE(v_email, ''), COALESCE(v_name, 'Trader'), v_avatar,
    'en', 'dark', NULL, FALSE
  )
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.paper_accounts (
    user_id,
    starting_balance, available_cash, portfolio_value,
    invested_value, realized_pnl, unrealized_pnl, total_pnl,
    total_trades, winning_trades, losing_trades, win_rate
  )
  VALUES (
    v_user_id,
    100000.00, 100000.00, 100000.00,
    0.00, 0.00, 0.00, 0.00,
    0, 0, 0, 0.00
  )
  ON CONFLICT (user_id) DO NOTHING;

  RETURN jsonb_build_object(
    'success', true,
    'is_new_user', true
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.ensure_user_account() TO authenticated;
GRANT EXECUTE ON FUNCTION public.handle_user_auth_intent(TEXT) TO authenticated;

-- Explicit schema and table grants (Strictly NO anon access to profiles or user data)
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.paper_accounts TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.account_ledger TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.orders TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.positions TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.trades TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.journal_entries TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.strategies TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.backtests TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.user_lesson_progress TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.quiz_attempts TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.user_skills TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.chart_exercise_attempts TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.scenario_attempts TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.training_plans TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.skill_recommendations TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.user_daily_drills TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.trader_skills TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.skill_assessments TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.trade_reviews TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.process_scores TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.mistake_patterns TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.weekly_reviews TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.achievements TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.psychology_events TO authenticated;
GRANT SELECT, INSERT ON TABLE public.bug_reports TO authenticated, anon;

-- Global catalog tables (public read for both authenticated and anon)
GRANT SELECT ON TABLE public.courses TO authenticated, anon;
GRANT SELECT ON TABLE public.modules TO authenticated, anon;
GRANT SELECT ON TABLE public.lessons TO authenticated, anon;
GRANT SELECT ON TABLE public.questions TO authenticated, anon;
GRANT SELECT ON TABLE public.chart_exercises TO authenticated, anon;
GRANT SELECT ON TABLE public.training_scenarios TO authenticated, anon;
GRANT SELECT ON TABLE public.daily_drills TO authenticated, anon;

-- Sequences
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- ============================================================
-- V47 SAFE MIGRATION
-- Run this block AFTER the base schema above.
-- It is safe to run multiple times (IF NOT EXISTS / DROP CONSTRAINT IF EXISTS).
-- Does NOT delete, drop, or truncate any existing rows or tables.
-- ============================================================

-- 1. Allow NOT_SURE as a valid experience_level value.
--    The app sets experience_level = 'NOT_SURE' when user selects "I don't know",
--    but the original CHECK constraint only allowed BEGINNER/INTERMEDIATE/ADVANCED.
--    This caused silent save failures for that level.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'profiles') THEN
    ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_experience_level_check;
    ALTER TABLE public.profiles ADD CONSTRAINT profiles_experience_level_check
      CHECK (
        experience_level IN ('BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'NOT_SURE')
        OR experience_level IS NULL
      );
  END IF;
END $$;

-- 2. Performance indexes — prevent sequential scans on high-frequency lookups.
--    All queries are user_id-scoped with RLS, so these indexes are critical.
CREATE INDEX IF NOT EXISTS idx_paper_accounts_user_id
  ON public.paper_accounts(user_id);

CREATE INDEX IF NOT EXISTS idx_orders_user_id
  ON public.orders(user_id);

CREATE INDEX IF NOT EXISTS idx_orders_created_at
  ON public.orders(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_trades_user_id
  ON public.trades(user_id);

CREATE INDEX IF NOT EXISTS idx_trades_exit_time
  ON public.trades(exit_time DESC);

CREATE INDEX IF NOT EXISTS idx_journal_entries_user_id
  ON public.journal_entries(user_id);

CREATE INDEX IF NOT EXISTS idx_account_ledger_user_id
  ON public.account_ledger(user_id);

CREATE INDEX IF NOT EXISTS idx_user_lesson_progress_user_id
  ON public.user_lesson_progress(user_id);

CREATE INDEX IF NOT EXISTS idx_positions_user_id
  ON public.positions(user_id);

-- 3. Ensure onboarding_completed defaults to FALSE for future new inserts.
--    We set the column DEFAULT only — we do NOT run an UPDATE on existing rows.
--    NULL is a valid legacy state for onboarding_completed.
--    Forcing NULL → FALSE would cause the level-selection screen to appear for
--    existing returning users who never explicitly completed onboarding. That is wrong.
--    Only future new INSERT statements will receive the FALSE default automatically.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'profiles') THEN
    ALTER TABLE public.profiles ALTER COLUMN onboarding_completed SET DEFAULT FALSE;
  END IF;
END $$;
