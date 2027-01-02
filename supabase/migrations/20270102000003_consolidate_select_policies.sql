-- ==========================================================================
-- Anusham Decors — Consolidate SELECT Policies per Role
-- Migration: 20270102000003_consolidate_select_policies.sql
-- ==========================================================================

DROP POLICY IF EXISTS "Users can read own profile" ON public.profiles;
DROP POLICY IF EXISTS "Admins can read all profiles" ON public.profiles;
CREATE POLICY "Users or admins can read profiles"
  ON public.profiles FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = id OR (SELECT app_private.is_admin()));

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
    EXECUTE format('DROP POLICY IF EXISTS "Public can read published %I" ON public.%I', tbl, tbl);
    EXECUTE format('DROP POLICY IF EXISTS "Admins can read all %I" ON public.%I', tbl, tbl);
    EXECUTE format(
      'CREATE POLICY "Anon can read published %I" ON public.%I FOR SELECT TO anon USING (is_published = true)',
      tbl, tbl
    );
    EXECUTE format(
      'CREATE POLICY "Authenticated can read published or admin all %I" ON public.%I FOR SELECT TO authenticated USING (is_published = true OR (SELECT app_private.is_admin()))',
      tbl, tbl
    );
  END LOOP;
END $$;
