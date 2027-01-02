-- ==========================================================================
-- Anusham Decors — Supabase Storage Bucket & Policies
-- Migration: 20270102000002_storage_bucket.sql
-- ==========================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'site-media',
  'site-media',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Public bucket serves published images directly via public URL without allowing
-- anonymous directory listing. Only verified admins may list/inspect, upload, update, or delete.
DROP POLICY IF EXISTS "Admins can view site-media objects" ON storage.objects;
CREATE POLICY "Admins can view site-media objects"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'site-media' AND (SELECT app_private.is_admin()));

DROP POLICY IF EXISTS "Admins can upload site-media objects" ON storage.objects;
CREATE POLICY "Admins can upload site-media objects"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'site-media' AND (SELECT app_private.is_admin()));

DROP POLICY IF EXISTS "Admins can update site-media objects" ON storage.objects;
CREATE POLICY "Admins can update site-media objects"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'site-media' AND (SELECT app_private.is_admin()))
  WITH CHECK (bucket_id = 'site-media' AND (SELECT app_private.is_admin()));

DROP POLICY IF EXISTS "Admins can delete site-media objects" ON storage.objects;
CREATE POLICY "Admins can delete site-media objects"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'site-media' AND (SELECT app_private.is_admin()));
