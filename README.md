# 🔖 Smart Bookmark Manager

> A real-time, full-stack bookmark manager built with **Next.js**, **Supabase**, and **Tailwind CSS v4** — deployed live on Vercel.

🌐 **Live Demo**: [https://smart-bookmark-xi-one.vercel.app/](https://smart-bookmark-xi-one.vercel.app/)

---

## ✨ Features

- **Google OAuth Authentication** — Secure, passwordless login via Google.
- **Add & Manage Bookmarks** — Save URLs with titles and descriptions instantly.
- **Real-time UI Updates** — Bookmark list refreshes dynamically without a full page reload after adding a new bookmark.
- **Row Level Security (RLS)** — Each user can only see and manage their own bookmarks (enforced at the database level via Supabase).
- **Modern UI** — Clean, responsive design with dark mode, glassmorphism effects, and smooth animations.
- **Protected Routes** — Middleware-based session management redirects unauthenticated users automatically.

---

## 🛠️ Tech Stack

| Layer            | Technology                               |
| ---------------- | ---------------------------------------- |
| **Frontend**     | Next.js 16 (App Router), React 19        |
| **Styling**      | Tailwind CSS v4, Lucide React icons      |
| **Backend / DB** | Supabase (PostgreSQL + Auth + Realtime)  |
| **Auth**         | Supabase Auth with Google OAuth Provider |
| **Deployment**   | Vercel                                   |
| **Language**     | TypeScript                               |

---

## 🚀 Getting Started (Local Development)

### 1. Prerequisites

- Node.js 18+ installed
- A [Supabase](https://supabase.com) project created

### 2. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/url-bookmark-manager.git
cd url-bookmark-manager/web
```

### 3. Supabase Configuration

#### Database Schema

Go to the **SQL Editor** in your Supabase dashboard and run:

```sql
-- Create bookmarks table
create table bookmarks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  url text not null,
  title text,
  description text,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table bookmarks enable row level security;

-- RLS Policies
create policy "Users can view their own bookmarks"
  on bookmarks for select using (auth.uid() = user_id);

create policy "Users can insert their own bookmarks"
  on bookmarks for insert with check (auth.uid() = user_id);

create policy "Users can delete their own bookmarks"
  on bookmarks for delete using (auth.uid() = user_id);
```

#### Authentication Setup

1. Go to **Authentication → Providers** and enable **Google**.
2. Add your Google OAuth credentials (Client ID & Secret).
3. Set the **Redirect URL** to:
   - Local: `http://localhost:3000/auth/callback`
   - Production: `https://your-app.vercel.app/auth/callback`

### 4. Environment Variables

Create a `.env.local` file in the `web/` directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### 5. Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
web/
├── app/
│   ├── _components/          # Shared components (e.g., AddBookmarkForm)
│   ├── auth/
│   │   ├── callback/         # OAuth callback handler
│   │   └── signout/          # Sign-out route
│   ├── dashboard/
│   │   ├── _components/      # Dashboard-specific components (BookmarkList, etc.)
│   │   └── page.tsx          # Protected dashboard page
│   ├── globals.css           # Global styles & Tailwind imports
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Landing / login page
├── utils/
│   └── supabase/
│       ├── client.ts         # Browser-side Supabase client
│       ├── server.ts         # Server-side Supabase client (uses cookies)
│       └── middleware.ts     # Session refresh logic for middleware
├── middleware.ts             # Next.js middleware for auth-protected routes
├── next.config.ts
├── tsconfig.json
└── .env.local                # (not committed) environment variables
```

---

## ☁️ Deploying to Vercel

1. Push your code to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → Import your repo.
3. Set the **Root Directory** to `web` (since the Next.js app lives in a subfolder).
4. Add all 4 environment variables from `.env.local` in the Vercel dashboard.
5. Click **Deploy**.

After deployment, update:

- **Google Cloud Console** → Add `https://your-app.vercel.app/auth/callback` to Authorized Redirect URIs.
- **Supabase Dashboard** → Authentication → URL Configuration → Add your Vercel domain.

---

## 🧗 Challenges Faced & How I Solved Them

Building this project was a great learning experience. Here are the real challenges I encountered and how I resolved each one:

---

### 1. 🔴 `Cannot find module 'next/server'`

**Problem**: After initializing the Next.js project, TypeScript couldn't resolve the `next/server` module, causing the middleware to fail immediately.

**Root Cause**: The project was initialized with an incompatible or mismatched version of Next.js types, and `node_modules` wasn't properly set up.

**Solution**: Ran `npm install` to ensure all dependencies were correctly installed, and verified that `next` was listed as a proper dependency in `package.json`. Also ensured `tsconfig.json` had the correct `moduleResolution` set to `bundler` for Next.js App Router compatibility.

---

### 2. 🔴 `Cannot find type definition file for 'node'`

**Problem**: TypeScript threw errors about missing `@types/node` type definitions, even though the package appeared to be installed.

**Root Cause**: The `tsconfig.json` had an explicit `types` array that didn't include `"node"`, causing TypeScript to ignore the installed `@types/node` package.

**Solution**: Updated `tsconfig.json` to explicitly include `"node"` in the `compilerOptions.types` array and reinstalled `@types/node` with `npm install --save-dev @types/node`.

---

### 3. 🔴 `Cannot find type definition file for 'estree'`

**Problem**: A cascading TypeScript error appeared for `@types/estree`, which is a transitive dependency used internally by some packages.

**Root Cause**: The `types` array in `tsconfig.json` was too restrictive and didn't account for implicit type libraries required by the toolchain.

**Solution**: Installed `@types/estree` explicitly as a dev dependency (`npm install --save-dev @types/estree`) and added it to the `tsconfig.json` types array to resolve the conflict.

---

### 4. 🔴 `Cannot find module 'lucide-react'`

**Problem**: After adding icons from `lucide-react` to the dashboard page, TypeScript reported the module couldn't be found, breaking the build.

**Root Cause**: The `lucide-react` package had not been installed in the project's `node_modules`.

**Solution**: Installed it explicitly with `npm install lucide-react`, which resolved the module error and allowed the icon components to be imported correctly.

---

### 5. 🔴 Add Bookmark Button Not Working

**Problem**: Clicking the "Add Bookmark" button had no visible effect — no bookmark was being saved and no error was shown.

**Root Cause**: The form submission handler had a logic error in how it was calling the Supabase insert function. The `user_id` was not being correctly passed, causing the insert to silently fail due to RLS policies rejecting the request.

**Solution**: Fixed the form handler to correctly retrieve the authenticated user's ID from the Supabase session before performing the insert, and added proper error handling with `console.error` and user-facing alerts to surface future errors.

---

### 6. 🔴 Error in `console.error` / Alert After Adding Bookmark

**Problem**: After fixing the button, an error was being thrown inside the error-handling block itself — the `error.message` was being accessed on a non-Error object returned by Supabase.

**Root Cause**: Supabase's `.insert()` returns `{ data, error }` where `error` is a `PostgrestError` object, not a native JavaScript `Error`. Accessing `.message` worked, but the surrounding logic was incorrectly structured, causing the error branch to always trigger.

**Solution**: Refactored the error handling to correctly destructure the Supabase response and only enter the error branch when `error !== null`, using `error.message` safely within that block.

---

### 7. 🔴 Bookmark List Not Updating Without Page Refresh

**Problem**: After successfully adding a bookmark, the new bookmark didn't appear in the list until the user manually refreshed the page.

**Root Cause**: The bookmark list was fetched server-side on initial load and stored as static state. The `AddBookmarkForm` component had no way to notify the parent `BookmarkList` component to re-fetch data after a successful insert.

**Solution**: Implemented a client-side state update pattern — after a successful insert, the new bookmark object returned by Supabase was appended directly to the local React state array using `setBookmarks(prev => [newBookmark, ...prev])`, making the UI update instantly without any network re-fetch or page reload.

---

## 📄 License

MIT — feel free to fork and build upon this project.
