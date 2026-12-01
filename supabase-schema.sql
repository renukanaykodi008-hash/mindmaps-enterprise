-- ============================================================================
-- MINDMAPS TECHNOLOGIES - PRODUCTION CLOUD DATABASE SCHEMA (PostgreSQL)
-- Run this SQL inside Supabase SQL Editor (https://supabase.com/dashboard)
-- ============================================================================

-- 1. CANDIDATES TABLE (Careers Applications + Admin ATS Pipeline)
CREATE TABLE IF NOT EXISTS public.candidates (
  id BIGINT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  role TEXT NOT NULL,
  exp TEXT DEFAULT 'Immediate Applicant',
  date TEXT NOT NULL,
  status TEXT DEFAULT 'NEW',
  skills TEXT DEFAULT 'Verified Careers Portal Application',
  linkedin TEXT DEFAULT '',
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. OPEN JOB PODS TABLE (Managed in Admin, Rendered Live on Careers Page)
CREATE TABLE IF NOT EXISTS public.jobs (
  id BIGINT PRIMARY KEY,
  title TEXT NOT NULL,
  dept TEXT NOT NULL,
  exp TEXT NOT NULL,
  loc TEXT NOT NULL,
  skills JSONB DEFAULT '[]'::jsonb,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. CLIENT PROPOSALS & INQUIRIES TABLE (Contact Page + Home Quote Form)
CREATE TABLE IF NOT EXISTS public.inquiries (
  id BIGINT PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT DEFAULT 'Direct Enterprise Lead',
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  service TEXT NOT NULL,
  budget TEXT DEFAULT 'TBD / Scoping',
  date TEXT NOT NULL,
  status TEXT DEFAULT 'NEW',
  msg TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES FOR PUBLIC WEB + ADMIN PORTAL
-- ============================================================================
ALTER TABLE public.candidates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Candidates Policies (Public Apply + Admin Manage)
CREATE POLICY "Allow public insert candidates" ON public.candidates FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow read candidates" ON public.candidates FOR SELECT USING (true);
CREATE POLICY "Allow update candidates" ON public.candidates FOR UPDATE USING (true);
CREATE POLICY "Allow delete candidates" ON public.candidates FOR DELETE USING (true);

-- Jobs Policies (Public Read Active Jobs + Admin Manage)
CREATE POLICY "Allow read jobs" ON public.jobs FOR SELECT USING (true);
CREATE POLICY "Allow insert jobs" ON public.jobs FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow update jobs" ON public.jobs FOR UPDATE USING (true);
CREATE POLICY "Allow delete jobs" ON public.jobs FOR DELETE USING (true);

-- Inquiries Policies (Public Submit Quote/Contact + Admin Manage)
CREATE POLICY "Allow public insert inquiries" ON public.inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow read inquiries" ON public.inquiries FOR SELECT USING (true);
CREATE POLICY "Allow update inquiries" ON public.inquiries FOR UPDATE USING (true);
CREATE POLICY "Allow delete inquiries" ON public.inquiries FOR DELETE USING (true);

-- Explicit Table Privileges (Required when Supabase auto-grant is disabled)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.candidates, public.jobs, public.inquiries TO anon, authenticated;
