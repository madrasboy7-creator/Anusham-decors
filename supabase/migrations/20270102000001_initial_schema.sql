-- ==========================================================================
-- Anusham Decors — Initial PostgreSQL Schema, RLS, Functions & Triggers
-- Migration: 20270102000001_initial_schema.sql
-- ==========================================================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Non-exposed schema for internal helpers & security-definer authorization checks
CREATE SCHEMA IF NOT EXISTS app_private;
REVOKE ALL ON SCHEMA app_private FROM PUBLIC;
GRANT USAGE ON SCHEMA app_private TO authenticated, service_role;

-- Updated-at trigger helper
CREATE OR REPLACE FUNCTION app_private.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- ==========================================================================
-- 1. PROFILES (RBAC & Admin Access Control)
-- ==========================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  full_name text,
  role text NOT NULL DEFAULT 'viewer' CHECK (role IN ('admin', 'viewer')),
  is_active boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_profiles_role_active ON public.profiles (role, is_active);

DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- Prevent client-side privilege escalation (role / is_active can only be changed
-- by postgres / service_role during operator provisioning)
CREATE OR REPLACE FUNCTION app_private.prevent_profile_privilege_escalation()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF current_user IN ('anon', 'authenticated') THEN
    IF NEW.role IS DISTINCT FROM OLD.role OR NEW.is_active IS DISTINCT FROM OLD.is_active THEN
      RAISE EXCEPTION 'Insufficient privileges to modify role or activation status';
    END IF;
    IF NEW.id IS DISTINCT FROM OLD.id THEN
      RAISE EXCEPTION 'Cannot change profile identity';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_profiles_prevent_escalation ON public.profiles;
CREATE TRIGGER trg_profiles_prevent_escalation
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION app_private.prevent_profile_privilege_escalation();

-- Non-recursive admin check inside private schema
CREATE OR REPLACE FUNCTION app_private.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT CASE
    WHEN (SELECT auth.uid()) IS NULL THEN false
    ELSE EXISTS (
      SELECT 1
      FROM public.profiles p
      WHERE p.id = (SELECT auth.uid())
        AND p.role = 'admin'
        AND p.is_active = true
    )
  END;
$$;

REVOKE ALL ON FUNCTION app_private.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION app_private.is_admin() TO authenticated, service_role;

-- Auto-provision inert viewer profile on auth.users signup (no admin access)
CREATE OR REPLACE FUNCTION app_private.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role, is_active)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NULL),
    'viewer',
    false
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION app_private.handle_new_user() FROM PUBLIC;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION app_private.handle_new_user();

-- ==========================================================================
-- 2. SITE SETTINGS (Singleton Company Profile & Contact Details)
-- ==========================================================================
CREATE TABLE IF NOT EXISTS public.site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  singleton_key text NOT NULL UNIQUE DEFAULT 'default' CHECK (singleton_key = 'default'),
  business_name text NOT NULL CHECK (char_length(trim(business_name)) > 0),
  associated_brand text,
  associated_brand_note text,
  established_year integer CHECK (established_year IS NULL OR (established_year >= 1900 AND established_year <= 2100)),
  tagline text,
  contact_person text,
  leadership_role text,
  phone_display text,
  phone_raw text,
  whatsapp_number text,
  address text,
  email text,
  business_hours text,
  footer_description text,
  copyright_name text,
  brand_logo_url text,
  associated_brand_logo_url text,
  social_links jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(social_links) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ==========================================================================
-- 3. PAGE SECTIONS (Editable Content Blocks across Home, About, Contact, etc.)
-- ==========================================================================
CREATE TABLE IF NOT EXISTS public.page_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_slug text NOT NULL CHECK (page_slug ~ '^[a-z0-9-]+$'),
  section_key text NOT NULL CHECK (section_key ~ '^[a-z0-9_-]+$'),
  eyebrow text,
  title text,
  subtitle text,
  body text,
  secondary_body text,
  quote text,
  image_url text,
  image_alt text,
  storage_path text,
  cta_label text,
  cta_href text,
  secondary_cta_label text,
  secondary_cta_href text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (page_slug, section_key)
);

CREATE INDEX IF NOT EXISTS idx_page_sections_lookup ON public.page_sections (page_slug, is_published, sort_order);

DROP TRIGGER IF EXISTS trg_page_sections_updated_at ON public.page_sections;
CREATE TRIGGER trg_page_sections_updated_at
  BEFORE UPDATE ON public.page_sections
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ==========================================================================
-- 4. PRINCIPLES (Five Guiding Principles)
-- ==========================================================================
CREATE TABLE IF NOT EXISTS public.principles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  number_label text NOT NULL,
  title text NOT NULL UNIQUE CHECK (char_length(trim(title)) > 0),
  description text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_principles_published_order ON public.principles (is_published, sort_order);

DROP TRIGGER IF EXISTS trg_principles_updated_at ON public.principles;
CREATE TRIGGER trg_principles_updated_at
  BEFORE UPDATE ON public.principles
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ==========================================================================
-- 5. SERVICE REGIONS
-- ==========================================================================
CREATE TABLE IF NOT EXISTS public.service_regions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE CHECK (char_length(trim(name)) > 0),
  state_region text,
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_service_regions_published_order ON public.service_regions (is_published, sort_order);

DROP TRIGGER IF EXISTS trg_service_regions_updated_at ON public.service_regions;
CREATE TRIGGER trg_service_regions_updated_at
  BEFORE UPDATE ON public.service_regions
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ==========================================================================
-- 6. PRODUCT CATEGORIES (Catalogue Page 1 & Page 2)
-- ==========================================================================
CREATE TABLE IF NOT EXISTS public.product_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$'),
  name text NOT NULL CHECK (char_length(trim(name)) > 0),
  short_name text,
  catalogue_page integer NOT NULL DEFAULT 1 CHECK (catalogue_page IN (1, 2)),
  description text,
  specifications jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(specifications) = 'array'),
  cover_image_url text,
  cover_image_alt text,
  storage_path text,
  related_service_slug text,
  is_featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_product_categories_page_order ON public.product_categories (catalogue_page, is_published, sort_order);
CREATE INDEX IF NOT EXISTS idx_product_categories_featured ON public.product_categories (is_featured, is_published, sort_order);

DROP TRIGGER IF EXISTS trg_product_categories_updated_at ON public.product_categories;
CREATE TRIGGER trg_product_categories_updated_at
  BEFORE UPDATE ON public.product_categories
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ==========================================================================
-- 7. PRODUCTS (Individual Product Designs & Photographs per Category)
-- ==========================================================================
CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.product_categories(id) ON DELETE CASCADE,
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$'),
  title text NOT NULL CHECK (char_length(trim(title)) > 0),
  description text,
  specifications jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(specifications) = 'array'),
  image_url text NOT NULL,
  thumbnail_url text,
  image_alt text NOT NULL,
  storage_path text,
  caption text,
  is_partial_asset boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_products_category_order ON public.products (category_id, is_published, sort_order);

DROP TRIGGER IF EXISTS trg_products_updated_at ON public.products;
CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ==========================================================================
-- 8. SERVICES (All 18 Individual Service Offerings & Specifications)
-- ==========================================================================
CREATE TABLE IF NOT EXISTS public.services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$'),
  number_label text NOT NULL,
  title text NOT NULL CHECK (char_length(trim(title)) > 0),
  short_title text,
  description text NOT NULL,
  additional_note text,
  specifications jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(specifications) = 'array'),
  image_url text,
  image_alt text,
  storage_path text,
  related_category_slug text,
  related_catalogue_page integer CHECK (related_catalogue_page IS NULL OR related_catalogue_page IN (1, 2)),
  enquiry_product_name text,
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_services_published_order ON public.services (is_published, sort_order);

DROP TRIGGER IF EXISTS trg_services_updated_at ON public.services;
CREATE TRIGGER trg_services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ==========================================================================
-- 9. GALLERY ITEMS (34 Project Gallery + 8 About Archive Snapshots)
-- ==========================================================================
CREATE TABLE IF NOT EXISTS public.gallery_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (char_length(trim(title)) > 0),
  caption text,
  description text,
  category text NOT NULL DEFAULT 'Project Installation',
  collection text NOT NULL DEFAULT 'project_gallery' CHECK (collection IN ('project_gallery', 'about_archive')),
  image_url text NOT NULL,
  image_alt text NOT NULL,
  storage_path text,
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (collection, image_url)
);

CREATE INDEX IF NOT EXISTS idx_gallery_items_collection_order ON public.gallery_items (collection, is_published, sort_order);
CREATE INDEX IF NOT EXISTS idx_gallery_items_category ON public.gallery_items (category, is_published);

DROP TRIGGER IF EXISTS trg_gallery_items_updated_at ON public.gallery_items;
CREATE TRIGGER trg_gallery_items_updated_at
  BEFORE UPDATE ON public.gallery_items
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ==========================================================================
-- 10. CLIENT LOGOS (All 20 Client Logos)
-- ==========================================================================
CREATE TABLE IF NOT EXISTS public.client_logos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE CHECK (char_length(trim(name)) > 0),
  logo_url text NOT NULL,
  alt_text text NOT NULL,
  storage_path text,
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_client_logos_published_order ON public.client_logos (is_published, sort_order);

DROP TRIGGER IF EXISTS trg_client_logos_updated_at ON public.client_logos;
CREATE TRIGGER trg_client_logos_updated_at
  BEFORE UPDATE ON public.client_logos
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ==========================================================================
-- 11. ENQUIRIES (Private Customer Enquiries)
-- ==========================================================================
CREATE TABLE IF NOT EXISTS public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL CHECK (char_length(trim(full_name)) >= 2 AND char_length(full_name) <= 120),
  phone text NOT NULL CHECK (char_length(regexp_replace(phone, '\D', '', 'g')) >= 10 AND char_length(phone) <= 30),
  product_service text NOT NULL CHECK (char_length(trim(product_service)) >= 2 AND char_length(product_service) <= 160),
  message text NOT NULL CHECK (char_length(trim(message)) >= 6 AND char_length(message) <= 3000),
  source_page text NOT NULL DEFAULT '/contact' CHECK (char_length(source_page) <= 120),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'completed', 'archived')),
  admin_notes text,
  archived_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status_created ON public.enquiries (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON public.enquiries (created_at DESC);

DROP TRIGGER IF EXISTS trg_enquiries_updated_at ON public.enquiries;
CREATE TRIGGER trg_enquiries_updated_at
  BEFORE UPDATE ON public.enquiries
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ==========================================================================
-- 12. SEO METADATA
-- ==========================================================================
CREATE TABLE IF NOT EXISTS public.seo_metadata (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_path text NOT NULL UNIQUE CHECK (page_path ~ '^/[a-z0-9/_-]*$'),
  title text NOT NULL CHECK (char_length(trim(title)) > 0),
  description text NOT NULL,
  og_title text,
  og_description text,
  og_image_url text,
  canonical_path text,
  robots_index boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_seo_metadata_updated_at ON public.seo_metadata;
CREATE TRIGGER trg_seo_metadata_updated_at
  BEFORE UPDATE ON public.seo_metadata
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ==========================================================================
-- ROW LEVEL SECURITY (RLS) ON EVERY TABLE
-- ==========================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.principles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_regions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_logos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seo_metadata ENABLE ROW LEVEL SECURITY;

-- Least-privilege explicit SQL grants
REVOKE ALL ON public.profiles FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.profiles TO authenticated;
GRANT UPDATE (full_name) ON public.profiles TO authenticated;

REVOKE ALL ON public.enquiries FROM PUBLIC, anon, authenticated;
GRANT INSERT (full_name, phone, product_service, message, source_page) ON public.enquiries TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.enquiries TO authenticated;

DO $$
DECLARE
  tbl text;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'site_settings', 'page_sections', 'principles', 'service_regions',
    'product_categories', 'products', 'services', 'gallery_items',
    'client_logos', 'seo_metadata'
  ]
  LOOP
    EXECUTE format('REVOKE ALL ON public.%I FROM PUBLIC, anon, authenticated', tbl);
    EXECUTE format('GRANT SELECT ON public.%I TO anon, authenticated', tbl);
    EXECUTE format('GRANT INSERT, UPDATE, DELETE ON public.%I TO authenticated', tbl);
  END LOOP;
END $$;

-- PROFILES policies
CREATE POLICY "Users can read own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = id);

CREATE POLICY "Admins can read all profiles"
  ON public.profiles FOR SELECT
  TO authenticated
  USING ((SELECT app_private.is_admin()));

CREATE POLICY "Users can update own display name"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING ((SELECT auth.uid()) = id)
  WITH CHECK ((SELECT auth.uid()) = id);

-- SITE SETTINGS policies (public read, admin manage)
CREATE POLICY "Public can read site settings"
  ON public.site_settings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can insert site settings"
  ON public.site_settings FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT app_private.is_admin()));

CREATE POLICY "Admins can update site settings"
  ON public.site_settings FOR UPDATE
  TO authenticated
  USING ((SELECT app_private.is_admin()))
  WITH CHECK ((SELECT app_private.is_admin()));

CREATE POLICY "Admins can delete site settings"
  ON public.site_settings FOR DELETE
  TO authenticated
  USING ((SELECT app_private.is_admin()));

-- SEO METADATA policies (public read, admin manage)
CREATE POLICY "Public can read seo metadata"
  ON public.seo_metadata FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can manage seo metadata insert"
  ON public.seo_metadata FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT app_private.is_admin()));

CREATE POLICY "Admins can manage seo metadata update"
  ON public.seo_metadata FOR UPDATE
  TO authenticated
  USING ((SELECT app_private.is_admin()))
  WITH CHECK ((SELECT app_private.is_admin()));

CREATE POLICY "Admins can manage seo metadata delete"
  ON public.seo_metadata FOR DELETE
  TO authenticated
  USING ((SELECT app_private.is_admin()));

-- Published-content tables helper loop
DO $$
DECLARE
  tbl text;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'page_sections', 'principles', 'service_regions',
    'product_categories', 'products', 'services',
    'gallery_items', 'client_logos'
  ]
  LOOP
    EXECUTE format(
      'CREATE POLICY "Public can read published %I" ON public.%I FOR SELECT TO anon, authenticated USING (is_published = true)',
      tbl, tbl
    );
    EXECUTE format(
      'CREATE POLICY "Admins can read all %I" ON public.%I FOR SELECT TO authenticated USING ((SELECT app_private.is_admin()))',
      tbl, tbl
    );
    EXECUTE format(
      'CREATE POLICY "Admins can insert %I" ON public.%I FOR INSERT TO authenticated WITH CHECK ((SELECT app_private.is_admin()))',
      tbl, tbl
    );
    EXECUTE format(
      'CREATE POLICY "Admins can update %I" ON public.%I FOR UPDATE TO authenticated USING ((SELECT app_private.is_admin())) WITH CHECK ((SELECT app_private.is_admin()))',
      tbl, tbl
    );
    EXECUTE format(
      'CREATE POLICY "Admins can delete %I" ON public.%I FOR DELETE TO authenticated USING ((SELECT app_private.is_admin()))',
      tbl, tbl
    );
  END LOOP;
END $$;

-- ENQUIRIES policies (public insert restricted to default status='new' & no admin fields; admin-only read/update/delete)
CREATE POLICY "Public can submit new enquiries"
  ON public.enquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'new'
    AND admin_notes IS NULL
    AND archived_at IS NULL
  );

CREATE POLICY "Admins can read enquiries"
  ON public.enquiries FOR SELECT
  TO authenticated
  USING ((SELECT app_private.is_admin()));

CREATE POLICY "Admins can update enquiries"
  ON public.enquiries FOR UPDATE
  TO authenticated
  USING ((SELECT app_private.is_admin()))
  WITH CHECK ((SELECT app_private.is_admin()));

CREATE POLICY "Admins can delete enquiries"
  ON public.enquiries FOR DELETE
  TO authenticated
  USING ((SELECT app_private.is_admin()));
