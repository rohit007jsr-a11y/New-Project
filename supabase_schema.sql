-- PartnerHub Agency Supabase Migration Script
-- Run this script in the Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)

-- 1. Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Create Profiles Table linked to auth.users
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  avatar_url TEXT,
  phone TEXT,
  country TEXT,
  role TEXT NOT NULL DEFAULT 'client' CHECK (role IN ('client', 'admin', 'owner', 'project_manager', 'designer', 'developer', 'support_agent')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Create Public Catalog Tables
CREATE TABLE IF NOT EXISTS public.service_categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  short_description TEXT,
  full_description TEXT,
  target_customer TEXT,
  features TEXT[] DEFAULT '{}',
  add_ons TEXT[] DEFAULT '{}',
  delivery_range TEXT,
  starting_price NUMERIC NOT NULL,
  icon_name TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.pricing_packages (
  id TEXT PRIMARY KEY,
  service_id TEXT REFERENCES public.service_categories(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL,
  currency TEXT DEFAULT 'USD',
  billing_type TEXT DEFAULT 'one_time',
  features TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS public.case_studies (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  summary TEXT,
  challenge TEXT,
  solution TEXT,
  features TEXT[] DEFAULT '{}',
  technology TEXT[] DEFAULT '{}',
  image_url TEXT,
  is_demo BOOLEAN DEFAULT TRUE,
  is_published BOOLEAN DEFAULT TRUE,
  created_at DATE DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS public.faqs (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT NOT NULL,
  is_published BOOLEAN DEFAULT TRUE,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.testimonials (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT,
  role TEXT,
  content TEXT NOT NULL,
  avatar_url TEXT,
  rating INT DEFAULT 5,
  is_published BOOLEAN DEFAULT TRUE,
  created_at DATE DEFAULT CURRENT_DATE
);

-- 4. Create Leads Table
CREATE TABLE IF NOT EXISTS public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  country TEXT,
  service_id TEXT,
  service_name TEXT,
  budget_range TEXT,
  desired_launch_date TEXT,
  description TEXT NOT NULL,
  attachment_url TEXT,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'quoted', 'converted', 'archived')),
  assigned_to TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Create Core Agency Application Tables
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  client_name TEXT,
  client_email TEXT,
  service_id TEXT,
  service_name TEXT,
  name TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'Planning',
  progress INT DEFAULT 0,
  start_date DATE,
  estimated_launch_date DATE,
  assigned_manager TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.milestones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  due_date DATE,
  sort_order INT DEFAULT 0,
  completed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS public.tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE NOT NULL,
  milestone_id UUID REFERENCES public.milestones(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  assigned_to TEXT,
  status TEXT DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'review', 'done')),
  due_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE NOT NULL,
  project_name TEXT,
  client_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  client_name TEXT,
  client_email TEXT,
  invoice_number TEXT NOT NULL UNIQUE,
  amount NUMERIC NOT NULL,
  currency TEXT DEFAULT 'USD',
  due_date DATE,
  status TEXT DEFAULT 'unpaid' CHECK (status IN ('unpaid', 'paid', 'overdue', 'cancelled')),
  stripe_customer_id TEXT,
  stripe_invoice_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID REFERENCES public.invoices(id) ON DELETE SET NULL,
  project_id UUID REFERENCES public.projects(id) ON DELETE SET NULL,
  client_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  amount NUMERIC NOT NULL,
  currency TEXT DEFAULT 'USD',
  provider TEXT DEFAULT 'stripe',
  checkout_session_id TEXT,
  payment_intent_id TEXT,
  status TEXT DEFAULT 'succeeded',
  paid_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.project_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE NOT NULL,
  sender_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  sender_name TEXT NOT NULL,
  sender_role TEXT NOT NULL,
  recipient_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  message TEXT NOT NULL,
  attachment_url TEXT,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.project_files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE NOT NULL,
  uploaded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  uploaded_by_name TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_type TEXT,
  file_size TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5b. Create Activity Logs and Notifications Tables
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id TEXT NOT NULL,
  actor_name TEXT NOT NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'info' CHECK (type IN ('info', 'success', 'warning', 'alert')),
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Profile Creation Trigger Function
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, avatar_url, role)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    COALESCE(new.raw_user_meta_data->>'avatar_url', 'https://picsum.photos/seed/user/150/150'),
    COALESCE(new.raw_user_meta_data->>'role', 'client')
  )
  ON CONFLICT (id) DO UPDATE SET
    full_name = EXCLUDED.full_name,
    avatar_url = EXCLUDED.avatar_url,
    updated_at = NOW();
  RETURN new;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 7. Helper Function for Staff Check
CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid()
    AND role IN ('owner', 'admin', 'project_manager', 'developer', 'designer', 'support_agent')
  );
$$;

-- 8. Enable Row Level Security (RLS) on ALL Tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pricing_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_studies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- 9. Row Level Security Policies

-- Profiles Policies
DROP POLICY IF EXISTS "Users view own profile or staff view all" ON public.profiles;
CREATE POLICY "Users view own profile or staff view all" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR public.is_staff());

DROP POLICY IF EXISTS "Users update own profile or staff update" ON public.profiles;
CREATE POLICY "Users update own profile or staff update" ON public.profiles
  FOR UPDATE USING (auth.uid() = id OR public.is_staff());

DROP POLICY IF EXISTS "Insert profile" ON public.profiles;
CREATE POLICY "Insert profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id OR public.is_staff());

-- Public Catalog Read Access
DROP POLICY IF EXISTS "Public read services" ON public.service_categories;
CREATE POLICY "Public read services" ON public.service_categories FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read packages" ON public.pricing_packages;
CREATE POLICY "Public read packages" ON public.pricing_packages FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read case studies" ON public.case_studies;
CREATE POLICY "Public read case studies" ON public.case_studies FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read faqs" ON public.faqs;
CREATE POLICY "Public read faqs" ON public.faqs FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read testimonials" ON public.testimonials;
CREATE POLICY "Public read testimonials" ON public.testimonials FOR SELECT USING (true);

-- Leads Policies (Anyone can insert inquiry, staff can read/manage)
DROP POLICY IF EXISTS "Anyone can submit a lead" ON public.leads;
CREATE POLICY "Anyone can submit a lead" ON public.leads FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Staff manage leads" ON public.leads;
CREATE POLICY "Staff manage leads" ON public.leads FOR ALL USING (public.is_staff());

-- Projects Policies (Clients see ONLY their own projects, staff sees all)
DROP POLICY IF EXISTS "Clients see own projects, staff sees all" ON public.projects;
CREATE POLICY "Clients see own projects, staff sees all" ON public.projects
  FOR SELECT USING (client_id = auth.uid() OR public.is_staff());

DROP POLICY IF EXISTS "Staff manage projects, clients edit own" ON public.projects;
CREATE POLICY "Staff manage projects, clients edit own" ON public.projects
  FOR ALL USING (public.is_staff() OR client_id = auth.uid());

-- Milestones Policies
DROP POLICY IF EXISTS "Select project milestones" ON public.milestones;
CREATE POLICY "Select project milestones" ON public.milestones
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = milestones.project_id
      AND (projects.client_id = auth.uid() OR public.is_staff())
    )
  );

DROP POLICY IF EXISTS "Staff manage milestones" ON public.milestones;
CREATE POLICY "Staff manage milestones" ON public.milestones
  FOR ALL USING (public.is_staff());

-- Tasks Policies
DROP POLICY IF EXISTS "Select project tasks" ON public.tasks;
CREATE POLICY "Select project tasks" ON public.tasks
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = tasks.project_id
      AND (projects.client_id = auth.uid() OR public.is_staff())
    )
  );

DROP POLICY IF EXISTS "Staff manage tasks" ON public.tasks;
CREATE POLICY "Staff manage tasks" ON public.tasks
  FOR ALL USING (public.is_staff());

-- Invoices Policies (Strictly client-isolated)
DROP POLICY IF EXISTS "Clients see own invoices" ON public.invoices;
CREATE POLICY "Clients see own invoices" ON public.invoices
  FOR SELECT USING (
    client_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = invoices.project_id
      AND projects.client_id = auth.uid()
    ) OR
    public.is_staff()
  );

DROP POLICY IF EXISTS "Manage invoices" ON public.invoices;
CREATE POLICY "Manage invoices" ON public.invoices
  FOR ALL USING (public.is_staff() OR client_id = auth.uid());

-- Payments Policies
DROP POLICY IF EXISTS "Clients see own payments" ON public.payments;
CREATE POLICY "Clients see own payments" ON public.payments
  FOR SELECT USING (client_id = auth.uid() OR public.is_staff());

DROP POLICY IF EXISTS "Insert payments" ON public.payments;
CREATE POLICY "Insert payments" ON public.payments
  FOR INSERT WITH CHECK (client_id = auth.uid() OR public.is_staff() OR auth.uid() IS NOT NULL);

-- Messages Policies
DROP POLICY IF EXISTS "Select messages" ON public.project_messages;
CREATE POLICY "Select messages" ON public.project_messages
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = project_messages.project_id
      AND (projects.client_id = auth.uid() OR public.is_staff())
    )
  );

DROP POLICY IF EXISTS "Insert messages" ON public.project_messages;
CREATE POLICY "Insert messages" ON public.project_messages
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = project_messages.project_id
      AND (projects.client_id = auth.uid() OR public.is_staff())
    )
  );

-- Files Policies
DROP POLICY IF EXISTS "Select files" ON public.project_files;
CREATE POLICY "Select files" ON public.project_files
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = project_files.project_id
      AND (projects.client_id = auth.uid() OR public.is_staff())
    )
  );

DROP POLICY IF EXISTS "Insert files" ON public.project_files;
CREATE POLICY "Insert files" ON public.project_files
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = project_files.project_id
      AND (projects.client_id = auth.uid() OR public.is_staff())
    )
  );

-- Activity Logs Policies
DROP POLICY IF EXISTS "Select activity logs" ON public.activity_logs;
CREATE POLICY "Select activity logs" ON public.activity_logs
  FOR SELECT USING (public.is_staff() OR actor_id = auth.uid()::text);

DROP POLICY IF EXISTS "Insert activity logs" ON public.activity_logs;
CREATE POLICY "Insert activity logs" ON public.activity_logs
  FOR INSERT WITH CHECK (true);

-- Notifications Policies
DROP POLICY IF EXISTS "Select notifications" ON public.notifications;
CREATE POLICY "Select notifications" ON public.notifications
  FOR SELECT USING (user_id = auth.uid() OR public.is_staff());

DROP POLICY IF EXISTS "Update notifications" ON public.notifications;
CREATE POLICY "Update notifications" ON public.notifications
  FOR UPDATE USING (user_id = auth.uid() OR public.is_staff());

DROP POLICY IF EXISTS "Insert notifications" ON public.notifications;
CREATE POLICY "Insert notifications" ON public.notifications
  FOR INSERT WITH CHECK (true);

-- 10. Seed Initial Data
INSERT INTO public.service_categories (id, name, slug, category, short_description, full_description, target_customer, features, add_ons, delivery_range, starting_price, icon_name)
VALUES
('srv-1', 'E-commerce Websites', 'e-commerce-websites', 'commerce', 'Scalable online stores with seamless payment integration, inventory management, and fast checkout.', 'Transform your retail business into a high-converting digital storefront with Stripe, SSLCOMMERZ, bKash, and order management.', 'Retailers, clothing brands, digital product creators', ARRAY['Custom storefront design', 'Multi-currency & local payment gateways', 'Inventory & coupon engine', 'Automated email receipts'], ARRAY['Mobile app companion', 'Inventory ERP sync'], '2 - 4 weeks', 650, 'ShoppingBag'),
('srv-2', 'Business & Service Websites', 'business-and-service-websites', 'business', 'Corporate websites designed to build trust, capture qualified leads, and showcase service offerings.', 'Modern, professional corporate web platforms engineered for agencies, law firms, consultancies, and clinics.', 'Small-to-medium enterprises, startups, consulting firms', ARRAY['High-impact hero visual', 'Interactive lead inquiry forms', 'Service catalog & team portfolio', 'SEO structure'], ARRAY['Live chat integration', 'Multi-language translation'], '1 - 3 weeks', 450, 'Building2'),
('srv-3', 'Booking & Appointment Websites', 'booking-and-appointment-websites', 'business', 'Automated scheduling systems for clinics, salons, coaches, consultants, and venue rentals.', 'Eliminate back-and-forth phone calls with self-service online scheduling and deposit collection.', 'Medical practices, wellness spas, beauty salons, consultants', ARRAY['Interactive real-time calendar', 'Deposit collection', 'Automated calendar sync', 'Client portal'], ARRAY['Multi-location support', 'Video consultation integration'], '2 - 3 weeks', 550, 'Calendar'),
('srv-4', 'SaaS & Web Applications', 'saas-and-web-applications', 'saas', 'Custom web software, subscription portals, and internal tools engineered for scale.', 'Turn your software vision into reality with authentication, user roles, subscription billing, and cloud database.', 'Tech startups, digital product founders, enterprise teams', ARRAY['Authentication & RBAC', 'Stripe subscription billing', 'Interactive React dashboards', 'Cloud database persistence'], ARRAY['AI LLM Integration', 'Advanced analytics'], '4 - 8 weeks', 1200, 'Cpu')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.pricing_packages (id, service_id, name, description, price, currency, billing_type, features)
VALUES
('pkg-1', 'srv-1', 'Starter', 'Ideal for launching your first online store with up to 50 products.', 650, 'USD', 'one_time', ARRAY['Up to 50 products', 'Stripe & 1 local gateway', 'Mobile responsive', '1 month support']),
('pkg-2', 'srv-1', 'Professional', 'Complete e-commerce solution for growing brands with advanced features.', 1250, 'USD', 'one_time', ARRAY['Unlimited products', 'All payment gateways (Stripe + bKash)', 'Coupon engine', 'Automated invoices', '3 months support']),
('pkg-4', 'srv-2', 'Starter', '5-page clean business site to showcase your company online.', 450, 'USD', 'one_time', ARRAY['5 custom pages', 'Lead contact form', 'Mobile optimization', 'Basic SEO'])
ON CONFLICT (id) DO NOTHING;

-- Ensure service_name column exists on public.leads
ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS service_name TEXT;
