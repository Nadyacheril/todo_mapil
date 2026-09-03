# Supabase Setup Guide for TaskFlow (Todo List App)

This guide walks you through setting up your Supabase project for the **TaskFlow** mobile application.

---

## 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and sign in (or create a free account).
2. Click **"New Project"**.
3. Choose your organization, enter a project name (e.g. `todo-mobile-app`), set a database password, and choose a region closest to you.
4. Click **"Create new project"** and wait about 1–2 minutes for the database to provision.

---

## 2. Run Database SQL Script

1. In your Supabase Dashboard, click on the **SQL Editor** icon in the left sidebar (looks like `>_` or SQL terminal).
2. Click **"New query"**.
3. Copy and paste the following SQL script:

```sql
-- ==============================================================================
-- TODO LIST APPLICATION - SUPABASE DATABASE SCHEMA & RLS POLICIES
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

-- 3. Drop existing policies if they exist (ensures safe re-running)
DROP POLICY IF EXISTS "Users can view their own todos" ON public.todos;
DROP POLICY IF EXISTS "Users can insert their own todos" ON public.todos;
DROP POLICY IF EXISTS "Users can update their own todos" ON public.todos;
DROP POLICY IF EXISTS "Users can delete their own todos" ON public.todos;

-- 4. RLS Policy: SELECT (Read)
CREATE POLICY "Users can view their own todos"
ON public.todos
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- 5. RLS Policy: INSERT (Create)
CREATE POLICY "Users can insert their own todos"
ON public.todos
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- 6. RLS Policy: UPDATE (Update)
CREATE POLICY "Users can update their own todos"
ON public.todos
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- 7. RLS Policy: DELETE (Delete)
CREATE POLICY "Users can delete their own todos"
ON public.todos
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

-- 8. Create indexes for high performance querying
CREATE INDEX IF NOT EXISTS todos_user_id_idx ON public.todos(user_id);
CREATE INDEX IF NOT EXISTS todos_date_idx ON public.todos(date);
CREATE INDEX IF NOT EXISTS todos_user_date_idx ON public.todos(user_id, date);
```

4. Click the **"Run"** (or press `Ctrl+Enter` / `Cmd+Enter`) button.
5. You should see `Success. No rows returned`.

---

## 3. Configure Authentication Settings

1. In your Supabase Dashboard, navigate to **Authentication** -> **Providers** -> **Email**.
2. Make sure **"Enable Email provider"** is turned **ON**.
3. (Optional for development): Under **Authentication** -> **URL Configuration**, you can disable **"Confirm email"** if you want new user registrations to be able to sign in immediately without clicking an email verification link.

---

## 4. Copy Your API Credentials to `.env`

1. In your Supabase Dashboard, click on **Project Settings** (gear icon at the bottom of the left sidebar).
2. Select **API** (or **Data API**).
3. Copy:
   - **Project URL**: `https://xxxxxxxxxxxxxxxx.supabase.co`
   - **anon public Key**: `eyJhbGciOi...`
4. Open the `.env` file in the root directory of this project and paste your credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key-here
```

5. Save the file.

---

## 5. You're All Set! 🚀

Now you can start the application:

```bash
npx expo start
```

Scan the QR code with the **Expo Go** app on your phone (iOS Camera or Android Expo Go app), or press `a` for Android Emulator / `i` for iOS Simulator.
