-- Robust Storage Bucket Setup
-- Jalankan script ini di Supabase Dashboard > SQL Editor

-- 1. Drop existing buckets if they exist (optional)
DELETE FROM storage.buckets WHERE id IN ('bansos-documents', 'sanggahan-documents', 'warga-profiles');

-- 2. Create bucket untuk dokumen bansos
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'bansos-documents',
  'bansos-documents',
  true,
  10485760, -- 10MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
);

-- 3. Create bucket untuk dokumen sanggahan
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'sanggahan-documents',
  'sanggahan-documents',
  true,
  10485760, -- 10MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
);

-- 4. Create bucket untuk profil warga
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'warga-profiles',
  'warga-profiles',
  true,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
);

-- 5. Drop existing policies if they exist
DROP POLICY IF EXISTS "Public read access for bansos documents" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload bansos documents" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update bansos documents" ON storage.objects;
DROP POLICY IF EXISTS "Public read access for sanggahan documents" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload sanggahan documents" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update sanggahan documents" ON storage.objects;
DROP POLICY IF EXISTS "Public read access for warga profiles" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload warga profiles" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update warga profiles" ON storage.objects;

-- 6. Create policies for bansos-documents
CREATE POLICY "Public read access for bansos documents" ON storage.objects
FOR SELECT USING (bucket_id = 'bansos-documents');

CREATE POLICY "Authenticated users can upload bansos documents" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'bansos-documents' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update bansos documents" ON storage.objects
FOR UPDATE USING (bucket_id = 'bansos-documents' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete bansos documents" ON storage.objects
FOR DELETE USING (bucket_id = 'bansos-documents' AND auth.role() = 'authenticated');

-- 7. Create policies for sanggahan-documents
CREATE POLICY "Public read access for sanggahan documents" ON storage.objects
FOR SELECT USING (bucket_id = 'sanggahan-documents');

CREATE POLICY "Authenticated users can upload sanggahan documents" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'sanggahan-documents' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update sanggahan documents" ON storage.objects
FOR UPDATE USING (bucket_id = 'sanggahan-documents' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete sanggahan documents" ON storage.objects
FOR DELETE USING (bucket_id = 'sanggahan-documents' AND auth.role() = 'authenticated');

-- 8. Create policies for warga-profiles
CREATE POLICY "Public read access for warga profiles" ON storage.objects
FOR SELECT USING (bucket_id = 'warga-profiles');

CREATE POLICY "Authenticated users can upload warga profiles" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'warga-profiles' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update warga profiles" ON storage.objects
FOR UPDATE USING (bucket_id = 'warga-profiles' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete warga profiles" ON storage.objects
FOR DELETE USING (bucket_id = 'warga-profiles' AND auth.role() = 'authenticated');

-- 9. Disable RLS for storage.objects (for development)
ALTER TABLE storage.objects DISABLE ROW LEVEL SECURITY;

-- 10. Verify bucket creation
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

-- 11. Check policies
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
