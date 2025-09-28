-- Fix Supabase Storage RLS policies to allow file uploads
-- Run this in Supabase SQL Editor

-- First, check if buckets exist
SELECT name FROM storage.buckets;

-- Create buckets if they don't exist (safe approach)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES 
  ('bansos-documents', 'bansos-documents', true, 52428800, ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']),
  ('sanggahan-documents', 'sanggahan-documents', true, 52428800, ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']),
  ('warga-profiles', 'warga-profiles', true, 52428800, ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'])
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Allow public uploads" ON storage.objects;
DROP POLICY IF EXISTS "Allow public downloads" ON storage.objects;
DROP POLICY IF EXISTS "Allow public access" ON storage.objects;

-- Create new policies for public access
CREATE POLICY "Allow public uploads" ON storage.objects
FOR INSERT WITH CHECK (bucket_id IN ('bansos-documents', 'sanggahan-documents', 'warga-profiles'));

CREATE POLICY "Allow public downloads" ON storage.objects
FOR SELECT USING (bucket_id IN ('bansos-documents', 'sanggahan-documents', 'warga-profiles'));

CREATE POLICY "Allow public updates" ON storage.objects
FOR UPDATE USING (bucket_id IN ('bansos-documents', 'sanggahan-documents', 'warga-profiles'));

CREATE POLICY "Allow public deletes" ON storage.objects
FOR DELETE USING (bucket_id IN ('bansos-documents', 'sanggahan-documents', 'warga-profiles'));

-- Verify the setup
SELECT 
  b.name as bucket_name,
  b.public,
  b.file_size_limit,
  b.allowed_mime_types
FROM storage.buckets b
WHERE b.name IN ('bansos-documents', 'sanggahan-documents', 'warga-profiles');

-- Check policies
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies 
WHERE tablename = 'objects' AND schemaname = 'storage';
