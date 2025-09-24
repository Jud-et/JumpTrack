### JumpTrack — Daily Movement & Wellness Tracker

JumpTrack helps active people log jump sessions, hydrate consistently, and keep up with stretching. It focuses on habit consistency, personal goals, and clear visual progress.

### 🔖 Project Title & Description
- **Audience**: People who prioritize daily movement and wellness.
- **Problem**: Tracking simple routines across multiple apps is tedious and discouraging.
- **Solution**: A single app to log jumps (duration or reps), hydration, and stretching; set goals; view daily/weekly/monthly summaries; and get motivational reminders and charts.

### 🛠️ Tech Stack
- **Languages**: TypeScript (strict)
- **Framework**: Next.js 14 (App Router, React 18)
- **UI**: React, Tailwind CSS, shadcn/ui patterns (CVA, Radix Slot), lucide-react icons
- **State/Data**: Next.js Server Components + API Routes, Supabase JS client
- **Backend**: Next.js API Routes, Supabase (managed Postgres + Auth)
- **Tooling**: ESLint, TypeScript, Prettier (optional)

### 🧠 AI Integration Strategy
- **Role of AI**: An assistant directed by the developer to scaffold features, draft components, and accelerate routine tasks.
- **Code generation**: Use IDE/CLI agent to create pages, API routes, components, and types from concise prompts (e.g., “scaffold hydration CRUD with Zod validation and optimistic UI”).
- **Testing**: Prompt AI to draft unit and integration tests, focusing on:
  - UI components (render, accessibility, interactions)
  - API route handlers (happy path, validation, auth/permission errors)
  - Utility functions (pure functions with edge cases)
- **Review**: Use AI to propose refactors, name improvements, and performance tweaks; maintain human review and run linters/tests.

### 🏗️ Architecture Overview
- **App Router**: Feature-first structure with route groups for dashboard/auth, and separate feature routes: `sessions`, `hydration`, `stretching`, `goals`, `reminders`, `charts`.
- **UI Shell**: `TopNav` + `Sidebar` via shadcn-style primitives (`Button`, `cn`).
- **Data Access**: API routes under `app/api/*` call Supabase; server components fetch data via fetch/route handlers.
- **Auth (upcoming)**: Supabase Auth (email/password, OAuth). Middleware to protect dashboard and feature routes.

### 📁 Folder Structure
- `app/`
  - `layout.tsx`, `page.tsx`
  - `(dashboard)/dashboard/page.tsx`
  - `(auth)/page.tsx`
  - `sessions/`, `hydration/`, `stretching/`, `goals/`, `reminders/`, `charts/`
  - `api/{sessions,hydration,stretching,goals,reminders}/route.ts`
- `components/`
  - `ui/button.tsx`
  - `nav/Sidebar.tsx`, `nav/Shell.tsx`, `nav/TopNav.tsx`
- `lib/`
  - `supabaseClient.ts`, `types.ts`, `utils.ts`, `shadcn.ts`
- `styles/globals.css`

### 🗃️ Data Model (Supabase Postgres)
- **profiles**: `id (uuid)`, `email`, `display_name`, `created_at`
- **jump_sessions**: `id`, `user_id`, `date`, `duration_minutes`, `reps`
- **hydration_logs**: `id`, `user_id`, `date`, `milliliters`
- **stretch_logs**: `id`, `user_id`, `date`, `routine`, `duration_minutes`
- **goals**: `id`, `user_id`, `type (enum: jumps|hydration|stretch)`, `target`, `period (enum: daily|weekly|monthly)`
- **reminders**: `id`, `user_id`, `type`, `message`, `schedule_cron`, `enabled`
- Index by `(user_id, date)` where relevant; enable RLS with per-user access policies.

### 📊 Core Features (MVP)
- **Record jump sessions**: track duration or reps.
- **Log hydration**: record water in ml/oz.
- **Track stretching**: routines with optional duration.
- **Progress summaries**: daily, weekly, monthly.
- **Personal goals**: targets for each activity + progress meter.
- **Motivational reminders**: scheduled nudges based on streaks.
- **Visual charts**: trend lines, streaks, goal attainment.

### 🧪 Testing Plan
- **Unit**: `vitest` or `jest` for utils and component behavior with `@testing-library/react`.
- **Integration**: Route handlers with mocked Supabase, edge cases (validation/auth errors).
- **E2E (later)**: Playwright for flows: log activity, view dashboard, update goal.
- **AI-assisted tests**: Prompt to generate suite skeletons and edge-case matrices.

### 🚀 Setup & Development
1) Create `.env.local` with:
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```
2) Install and run:
```
pnpm i || npm i
npm run dev
```
3) Visit `http://localhost:3000`.

### 🗺️ Roadmap
- **Auth**: Email/OAuth via Supabase, protected routes, profile settings
- **CRUD**: Full create/edit/delete for all features with optimistic UI
- **Charts**: `react-chartjs-2` or `recharts` components for trends and streaks
- **Goals**: Progress bars, alerts when behind/ahead, auto-adjust suggestions
- **Reminders**: Client notifications + server schedules
- **Sync/Mobile**: PWA install, offline cache, background sync
- **Insights**: Streak calculations, best times, hydration gaps

### 🤝 Contribution Guidelines
- Use TypeScript strict, keep components small and accessible.
- Prefer server components; isolate client hooks to leaf components.
- Add/extend shadcn UI primitives as needed.

