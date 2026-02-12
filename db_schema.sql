-- Copy and paste this into the Supabase SQL Editor to create your tables

-- 1. Create 'posts' table (matches SocialWorkPost interface)
CREATE TABLE IF NOT EXISTS public.posts (
    id text PRIMARY KEY,
    title text NOT NULL,
    description text NOT NULL,
    "imageUrl" text, -- Quoted to preserve camelCase matching existing frontend code
    date text,
    tags text[]
);

-- 2. Create 'goals' table (matches GoalPost interface)
CREATE TABLE IF NOT EXISTS public.goals (
    id text PRIMARY KEY,
    title text NOT NULL,
    description text NOT NULL,
    summary text,
    "imageUrl" text,
    date text
);

-- 3. Create 'suggestions' table (matches Suggestion interface)
CREATE TABLE IF NOT EXISTS public.suggestions (
    id text PRIMARY KEY,
    name text NOT NULL,
    email text,
    message text NOT NULL,
    timestamp bigint
);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.suggestions ENABLE ROW LEVEL SECURITY;

-- 5. Create Access Policies
-- Note: Since authentication is currently handled via a simple local password in the app,
-- we are enabling "Public" access to these tables so the app can function.
-- In a fully production app with Supabase Auth users, you would restrict Insert/Update to authenticated users.

-- Allow anyone to read posts and goals
CREATE POLICY "Public Read Posts" ON public.posts FOR SELECT USING (true);
CREATE POLICY "Public Read Goals" ON public.goals FOR SELECT USING (true);

-- Allow anyone to create/edit posts (Secured by your App's Admin Login UI)
CREATE POLICY "Public Write Posts" ON public.posts FOR INSERT WITH CHECK (true);
CREATE POLICY "Public Update Posts" ON public.posts FOR UPDATE USING (true);

CREATE POLICY "Public Write Goals" ON public.goals FOR INSERT WITH CHECK (true);
CREATE POLICY "Public Update Goals" ON public.goals FOR UPDATE USING (true);

-- Suggestions: Anyone can insert, anyone can read (needed for admin dashboard)
CREATE POLICY "Public Insert Suggestions" ON public.suggestions FOR INSERT WITH CHECK (true);
CREATE POLICY "Public Read Suggestions" ON public.suggestions FOR SELECT USING (true);
