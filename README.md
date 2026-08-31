# 📱 gootodo - Todo List Mobile Application

A clean, modern, minimalist **Todo List Mobile Application** built with **React Native**, **Expo (SDK 54)**, **TypeScript**, and **Supabase (Auth & PostgreSQL Database)** with Row Level Security (RLS). Designed exclusively for mobile devices with an intuitive user experience and an elegant Light Blue & Dark Blue theme.

---

## ✨ Features

- 🔐 **Supabase Authentication**: Email and password registration, login, session persistence via AsyncStorage, and logout.
- 🛡️ **Row Level Security (RLS)**: Strict user data isolation—each user can only view, create, modify, and delete their own tasks.
- 📅 **Interactive Date Selector**: Horizontal scrollable date bar showing day names and numbers (`Mon 30`, `Tue 31`, etc.) with real-time date filtering.
- 🔍 **Real-Time Search**: Instant search across task titles and descriptions combined with date filtering.
- ⚡ **Complete CRUD Functionality**:
  - **Create**: Add new tasks with title, multiline description/notes, and scheduled date.
  - **Read**: View personal tasks with pull-to-refresh.
  - **Update**: Edit task details, reschedule dates, and toggle completion directly from the list card.
  - **Delete**: Permanently remove tasks with confirmation dialogs.
- 📊 **Quick Statistics**: Real-time counter of total, pending, and completed tasks for the selected date.
- 🎨 **Modern Minimalist UI**: Tailored Light Blue & Dark Blue theme with responsive cards, smooth border radii, soft shadows, and clean typography.
- 📱 **Expo Go Compatible**: Fully compatible with Expo Go on Android and iOS.

---

## 🎨 Color Palette

| Color | Hex | Role |
|---|---|---|
| **Dark Blue** | `#1E3A8A` / `#0F2C59` | Primary color, buttons, active date selection, FAB |
| **Light Blue** | `#EBF3FA` / `#D6E8F7` | Supporting backgrounds, badges, subtle accents |
| **White** | `#FFFFFF` | Cards, input fields, modals |
| **Light Gray** | `#E2E8F0` / `#F1F5F9` | Borders, dividers, subtle secondary elements |

---

## 📁 Project Structure

```text
tugas_todo_mapil/
├── app/                         # Expo Router screens
│   ├── (auth)/
│   │   ├── _layout.tsx          # Auth stack configuration
│   │   ├── login.tsx            # Screen 1: Login
│   │   └── register.tsx         # Screen 2: Register
│   ├── _layout.tsx              # Root layout & auth session gate
│   ├── index.tsx                # Screen 3: Home / Todo List
│   ├── create.tsx               # Screen 4: Create Todo
│   └── edit/
│       └── [id].tsx             # Screen 5: Edit & Delete Todo
├── components/                  # Reusable UI components
│   ├── ui/
│   │   ├── CustomButton.tsx     # Reusable button with variants & loading state
│   │   ├── CustomInput.tsx      # Reusable text input with validation & icons
│   │   └── Loading.tsx          # Spinner and full-screen loading state
│   ├── DatePickerModal.tsx      # Cross-platform date picker modal
│   ├── DateSelector.tsx         # Horizontal scrollable date bar
│   ├── EmptyState.tsx           # Empty list illustration & messaging
│   ├── FloatingActionButton.tsx # Bottom-right '+' action button
│   ├── SearchBar.tsx            # Real-time search input
│   └── TodoCard.tsx             # Interactive task card with status toggle
├── constants/
│   └── colors.ts                # App theme colors and styling tokens
├── contexts/
│   └── AuthContext.tsx          # Supabase Auth provider and session listener
├── lib/
│   └── supabase.ts              # Supabase client with AsyncStorage & polyfills
├── supabase/
│   └── schema.sql               # Ready-to-run database table & RLS policies
├── types/
│   ├── database.ts              # Database schema types
│   └── todo.ts                  # Application interfaces and DTOs
├── .env.example                 # Environment variables template
├── .env                         # Local environment variables
└── SUPABASE_SETUP.md            # Step-by-step Supabase configuration guide
```

---

## 🚀 Getting Started

### 1. Configure Supabase

1. Open [Supabase Dashboard](https://supabase.com) and create or select your project.
2. Go to the **SQL Editor** and execute the script inside [`supabase/schema.sql`](./supabase/schema.sql).
   *(Refer to [`SUPABASE_SETUP.md`](./SUPABASE_SETUP.md) for full instructions).*
3. Open the `.env` file in the project root and add your Supabase credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key-here
```

### 2. Run the Application

Start the Expo development server:

```bash
npx expo start
```

### 3. Open in Expo Go

- **Physical Device**: Scan the QR code in your terminal using the **Expo Go** app (Android) or the **Camera** app (iOS).
- **Android Emulator**: Press `a` in the terminal.
- **iOS Simulator**: Press `i` in the terminal.

---

## 🔒 Security & Row Level Security (RLS)

All task data is secured directly at the database layer using PostgreSQL Row Level Security:
- **SELECT**: Users can only fetch rows where `auth.uid() = user_id`.
- **INSERT**: Users can only insert rows with their own `auth.uid()`.
- **UPDATE**: Users can only update their own rows.
- **DELETE**: Users can only delete their own rows.
