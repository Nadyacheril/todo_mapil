-- ==============================================================================
-- TODO LIST APPLICATION - SUPABASE DATABASE SCHEMA & RLS POLICIES
-- ==============================================================================
-- Copy and run this entire script directly in your Supabase SQL Editor.
-- ==============================================================================

-- 1. Create the 'todos' table
CREATE TABLE IF NOT EXISTS public.todos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    is_done BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.todos ENABLE ROW LEVEL SECURITY;

-- 3. Drop existing policies if they exist (ensures safe re-running of script)
DROP POLICY IF EXISTS "Users can view their own todos" ON public.todos;
DROP POLICY IF EXISTS "Users can insert their own todos" ON public.todos;
DROP POLICY IF EXISTS "Users can update their own todos" ON public.todos;
DROP POLICY IF EXISTS "Users can delete their own todos" ON public.todos;

-- 4. RLS Policy: SELECT (Read)
-- Authenticated users can only view rows where user_id equals their auth.uid()
CREATE POLICY "Users can view their own todos"
ON public.todos
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- 5. RLS Policy: INSERT (Create)
-- Authenticated users can only insert rows where user_id equals their auth.uid()
CREATE POLICY "Users can insert their own todos"
ON public.todos
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- 6. RLS Policy: UPDATE (Update)
-- Authenticated users can only modify rows where user_id equals their auth.uid()
CREATE POLICY "Users can update their own todos"
ON public.todos
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- 7. RLS Policy: DELETE (Delete)
-- Authenticated users can only remove rows where user_id equals their auth.uid()
CREATE POLICY "Users can delete their own todos"
ON public.todos
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

-- 8. Create indexes for high performance querying
CREATE INDEX IF NOT EXISTS todos_user_id_idx ON public.todos(user_id);
CREATE INDEX IF NOT EXISTS todos_date_idx ON public.todos(date);
CREATE INDEX IF NOT EXISTS todos_user_date_idx ON public.todos(user_id, date);
