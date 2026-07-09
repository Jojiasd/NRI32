# College Management System

A modern university website built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui.

## Features

- **Public Website**: Modern responsive design with sections for Heros, Statistics, Programs, Events, Placements, Faculty, Campus Life, Departments, Gallery, and Notices
- **Admin Dashboard**: Protected admin routes for managing images and content
- **Authentication**: Supabase-based authentication with role-based access control
- **Image Management**: Upload, manage, and categorize images with Supabase Storage

## Tech Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React Icons
- Framer Motion
- Supabase (Database, Auth, Storage)

## Setup

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` with your Supabase credentials:
```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. Run the development server:
```bash
npm run dev
```

## Project Structure

```
/app
  /admin
    /dashboard - Admin dashboard with statistics
    /uploads - Image upload page
    /images - Manage images page
    /settings - Admin settings
  /auth
    /login - User login
    /register - User registration
    /forgot-password - Password reset
  /components
    /ui - shadcn/ui components
    /layout - Admin layout components
  /lib
    /actions - Server actions for data fetching
    /constants - Constants and configurations
    /supabase - Supabase client utilities
```

## Color Palette

- Primary: `#0A2A66` / `#0F3D91`
- Secondary: `#FDB813` / `#F6B100`
- Background: `#F8FAFC`
- Text: `#111827`

## Image Categories

- logo, banner, latest-events, placements, faculty, students, campus, departments, gallery, notices