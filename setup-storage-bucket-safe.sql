-- Safe Storage Bucket Setup (No Admin Permissions Required)
-- Jalankan script ini di Supabase Dashboard > SQL Editor

-- 1. Create bucket untuk dokumen bansos (jika belum ada)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'bansos-documents',
  'bansos-documents',
  true,
  10485760, -- 10MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
) ON CONFLICT (id) DO NOTHING;

-- 2. Create bucket untuk dokumen sanggahan (jika belum ada)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'sanggahan-documents',
  'sanggahan-documents',
  true,
  10485760, -- 10MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
) ON CONFLICT (id) DO NOTHING;

-- 3. Create bucket untuk profil warga (jika belum ada)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'warga-profiles',
  'warga-profiles',
  true,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
) ON CONFLICT (id) DO NOTHING;

-- 4. Create policies for bansos-documents (jika belum ada)
DO $$
BEGIN
  -- Public read access
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'Public read access for bansos documents'
  ) THEN
    CREATE POLICY "Public read access for bansos documents" ON storage.objects
    FOR SELECT USING (bucket_id = 'bansos-documents');
  END IF;

  -- Authenticated upload
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'Authenticated users can upload bansos documents'
  ) THEN
    CREATE POLICY "Authenticated users can upload bansos documents" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'bansos-documents' AND auth.role() = 'authenticated');
  END IF;

  -- Authenticated update
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'Authenticated users can update bansos documents'
  ) THEN
    CREATE POLICY "Authenticated users can update bansos documents" ON storage.objects
    FOR UPDATE USING (bucket_id = 'bansos-documents' AND auth.role() = 'authenticated');
  END IF;

  -- Authenticated delete
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'Authenticated users can delete bansos documents'
  ) THEN
    CREATE POLICY "Authenticated users can delete bansos documents" ON storage.objects
    FOR DELETE USING (bucket_id = 'bansos-documents' AND auth.role() = 'authenticated');
  END IF;
END $$;

-- 5. Create policies for sanggahan-documents (jika belum ada)
DO $$
BEGIN
  -- Public read access
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'Public read access for sanggahan documents'
  ) THEN
    CREATE POLICY "Public read access for sanggahan documents" ON storage.objects
    FOR SELECT USING (bucket_id = 'sanggahan-documents');
  END IF;

  -- Authenticated upload
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'Authenticated users can upload sanggahan documents'
  ) THEN
    CREATE POLICY "Authenticated users can upload sanggahan documents" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'sanggahan-documents' AND auth.role() = 'authenticated');
  END IF;

  -- Authenticated update
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'Authenticated users can update sanggahan documents'
  ) THEN
    CREATE POLICY "Authenticated users can update sanggahan documents" ON storage.objects
    FOR UPDATE USING (bucket_id = 'sanggahan-documents' AND auth.role() = 'authenticated');
  END IF;

  -- Authenticated delete
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'Authenticated users can delete sanggahan documents'
  ) THEN
    CREATE POLICY "Authenticated users can delete sanggahan documents" ON storage.objects
    FOR DELETE USING (bucket_id = 'sanggahan-documents' AND auth.role() = 'authenticated');
  END IF;
END $$;

-- 6. Create policies for warga-profiles (jika belum ada)
DO $$
BEGIN
  -- Public read access
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'Public read access for warga profiles'
  ) THEN
    CREATE POLICY "Public read access for warga profiles" ON storage.objects
    FOR SELECT USING (bucket_id = 'warga-profiles');
  END IF;

  -- Authenticated upload
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'Authenticated users can upload warga profiles'
  ) THEN
    CREATE POLICY "Authenticated users can upload warga profiles" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'warga-profiles' AND auth.role() = 'authenticated');
  END IF;

  -- Authenticated update
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'Authenticated users can update warga profiles'
  ) THEN
    CREATE POLICY "Authenticated users can update warga profiles" ON storage.objects
    FOR UPDATE USING (bucket_id = 'warga-profiles' AND auth.role() = 'authenticated');
  END IF;

  -- Authenticated delete
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'Authenticated users can delete warga profiles'
  ) THEN
    CREATE POLICY "Authenticated users can delete warga profiles" ON storage.objects
    FOR DELETE USING (bucket_id = 'warga-profiles' AND auth.role() = 'authenticated');
  END IF;
END $$;

-- 7. Verify bucket creation
SELECT 
  id, 
  name, 
  public, 
  file_size_limit, 
  allowed_mime_types,
  created_at
FROM storage.buckets 
WHERE id IN ('bansos-documents', 'sanggahan-documents', 'warga-profiles')
ORDER BY created_at;

-- 8. Check policies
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
WHERE tablename = 'objects' 
AND schemaname = 'storage'
ORDER BY policyname;
