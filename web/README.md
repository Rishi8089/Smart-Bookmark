# Smart Bookmark Manager

A real-time, aesthetically pleasing bookmark manager built with **Next.js 14**, **Supabase**, and **Tailwind CSS**.

## Features

- **Google Authentication**: Secure passwordless login.
- **Real-time Sync**: Bookmarks update instantly across all open tabs/devices using Supabase Realtime.
- **Row Level Security (RLS)**: Data is strictly isolated per user.
- **Modern UI**: Clean, responsive design with dark mode and glassmorphism effects.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), Tailwind CSS, Lucide React
- **Backend**: Supabase (PostgreSQL, Auth, Realtime)

## Setup Instructions

### 1. Prerequisites

- Node.js 18+ installed.
- A Supabase project.

### 2. Supabase Configuration

1.  **Database Schema**:
    Go to the SQL Editor in your Supabase dashboard and run the content of `supabase_schema.sql` (found in the project root or brain artifacts). This handles table creation, RLS policies, and Realtime replication.

    _Important_: Ensure `supabase_realtime` publication includes the `bookmarks` table. The SQL script handles this.

2.  **Authentication**:
    - Go to **Authentication > Providers** and enable **Google**.
    - Configure the **Redirect URL** to `http://localhost:3000/auth/callback`.

3.  **Environment Variables**:
    - Copy `.env.local` example (or create it) in the `web` directory.
    - Fill in your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

### 3. Installation & Run

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

- `/app`: Next.js App Router pages.
  - `/auth`: Auth callback and signout routes.
  - `/dashboard`: Protected dashboard area.
  - `page.tsx`: Landing page.
- `/utils/supabase`: Supabase client configurations for Server, Client, and Middleware contexts.
- `middleware.ts`: Handles session refreshing.
