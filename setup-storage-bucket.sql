-- Setup Storage Bucket untuk dokumen gambar
-- Jalankan script ini di Supabase Dashboard > SQL Editor

-- 1. Buat bucket untuk dokumen bansos
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'bansos-documents',
  'bansos-documents',
  true,
  10485760, -- 10MB limit
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
);

-- 2. Buat bucket untuk dokumen sanggahan
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'sanggahan-documents',
  'sanggahan-documents',
  true,
  10485760, -- 10MB limit
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
);

-- 3. Buat bucket untuk profil warga
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'warga-profiles',
  'warga-profiles',
  true,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/png', 'image/webp']
);

-- 4. Set policy untuk bucket bansos-documents (public read)
CREATE POLICY "Public read access for bansos documents" ON storage.objects
FOR SELECT USING (bucket_id = 'bansos-documents');

CREATE POLICY "Authenticated users can upload bansos documents" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'bansos-documents' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update bansos documents" ON storage.objects
FOR UPDATE USING (bucket_id = 'bansos-documents' AND auth.role() = 'authenticated');

-- 5. Set policy untuk bucket sanggahan-documents (public read)
CREATE POLICY "Public read access for sanggahan documents" ON storage.objects
FOR SELECT USING (bucket_id = 'sanggahan-documents');

CREATE POLICY "Authenticated users can upload sanggahan documents" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'sanggahan-documents' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update sanggahan documents" ON storage.objects
FOR UPDATE USING (bucket_id = 'sanggahan-documents' AND auth.role() = 'authenticated');

-- 6. Set policy untuk bucket warga-profiles (public read)
CREATE POLICY "Public read access for warga profiles" ON storage.objects
FOR SELECT USING (bucket_id = 'warga-profiles');

CREATE POLICY "Authenticated users can upload warga profiles" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'warga-profiles' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update warga profiles" ON storage.objects
FOR UPDATE USING (bucket_id = 'warga-profiles' AND auth.role() = 'authenticated');

-- 7. Disable RLS untuk storage.objects (opsional, untuk kemudahan development)
-- ALTER TABLE storage.objects DISABLE ROW LEVEL SECURITY;

-- 8. Verifikasi bucket yang dibuat
SELECT id, name, public, file_size_limit, allowed_mime_types 
FROM storage.buckets 
WHERE id IN ('bansos-documents', 'sanggahan-documents', 'warga-profiles');
