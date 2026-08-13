# PartnerHub Agency - Supabase Integration & Setup Guide

This guide details how to connect your **PartnerHub Agency** application to a real Supabase backend with PostgreSQL, Row Level Security (RLS), User Authentication, and Profile triggers.

---

## 1. Create a Supabase Project

1. Go to [Supabase.com](https://supabase.com) and log in or create a free account.
2. Click **New Project**.
3. Set your project name to `partnerhub-agency`, enter a strong database password, and choose your preferred region.
4. Click **Create new project** and wait ~1 minute for deployment.

---

## 2. Retrieve API Keys & Environment Variables

1. In your Supabase Dashboard, go to **Project Settings** (gear icon) -> **API**.
2. Copy your **Project URL** and **`anon` public key**.
3. In your AI Studio project environment settings (or `.env.local` for local execution):
   ```env
   NEXT_PUBLIC_SUPABASE_URL="https://your-project-id.supabase.co"
   NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-public-key"
   SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
   ```

---

## 3. Run Database Migration & Trigger Setup

1. In your Supabase Dashboard, open the **SQL Editor** from the left navigation bar.
2. Click **New query**.
3. Open the file `supabase_schema.sql` (found in the root of this project) or `supabase/migrations/20260813000000_init_partnerhub_agency.sql`.
4. Copy the entire contents of `supabase_schema.sql` and paste it into the SQL Editor.
5. Click **Run** (or press `Ctrl` + `Enter`).

---

## 4. Features Included in this Schema

- **Profiles Table & Trigger**: Automatically generates a record in `public.profiles` whenever a new user signs up via Supabase Auth (`auth.users`).
- **Row Level Security (RLS)**:
  - **Data Isolation**: Clients can ONLY view and manage their own projects, invoices, payments, tasks, milestones, and files (`client_id = auth.uid()`).
  - **Staff Permissions**: Users with role `'admin'`, `'owner'`, `'project_manager'`, `'developer'`, or `'designer'` can access all records across client accounts.
  - **Inquiry Submission**: Anyone (including anonymous visitors) can submit project leads through `/contact` or the `/pricing` calculator.
- **Pre-populated Catalog**: Seeds initial service categories and pricing packages into your Supabase database.

---

## 5. Authentication Flow

- **Sign Up / Sign In**: Available via the top-navigation "Sign In / Register" modal or customer portal.
- **Role Assignment**: By default, new users receive the `client` role. Agency staff accounts can be granted `admin` or `owner` roles by updating their record in the `public.profiles` table.

---

## 6. Verification & Testing

1. Launch PartnerHub Agency.
2. If `NEXT_PUBLIC_SUPABASE_URL` is configured, authentication requests will go directly to Supabase Auth.
3. Submit a project inquiry via `/contact` — check your Supabase dashboard under `Table Editor -> leads` to see the inquiry record.
4. Sign up as a new user — check `Table Editor -> profiles` to verify the automated trigger created the user profile.
