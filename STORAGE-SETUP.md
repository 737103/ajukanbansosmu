# Setup Supabase Storage Bucket

## 1. Jalankan SQL Script

Buka Supabase Dashboard > SQL Editor dan jalankan script `setup-storage-bucket.sql`:

```sql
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

-- 7. Verifikasi bucket yang dibuat
SELECT id, name, public, file_size_limit, allowed_mime_types 
FROM storage.buckets 
WHERE id IN ('bansos-documents', 'sanggahan-documents', 'warga-profiles');
```

## 2. Bucket yang Dibuat

### `bansos-documents`
- **Tujuan:** Menyimpan dokumen pengajuan bansos (KTP, KK, foto rumah, selfie)
- **Ukuran maksimal:** 10MB per file
- **Format yang didukung:** JPG, PNG, WebP, GIF
- **Struktur folder:**
  - `ktp/` - Foto KTP
  - `kk/` - Foto Kartu Keluarga
  - `rumah-depan/` - Foto rumah tampak depan
  - `rumah-dalam/` - Foto rumah tampak dalam
  - `selfie/` - Foto selfie dengan E-KTP

### `sanggahan-documents`
- **Tujuan:** Menyimpan bukti sanggahan
- **Ukuran maksimal:** 10MB per file
- **Format yang didukung:** JPG, PNG, WebP, GIF
- **Struktur folder:**
  - `bukti/` - Foto bukti sanggahan

### `warga-profiles`
- **Tujuan:** Menyimpan foto profil warga
- **Ukuran maksimal:** 5MB per file
- **Format yang didukung:** JPG, PNG, WebP
- **Struktur folder:**
  - `profiles/` - Foto profil warga

## 3. Fitur yang Sudah Diimplementasi

### Upload Functions
- ✅ `uploadBansosDocuments()` - Upload semua dokumen bansos sekaligus
- ✅ `uploadSanggahanDocument()` - Upload bukti sanggahan
- ✅ `uploadWargaProfile()` - Upload foto profil warga
- ✅ `deleteFile()` - Hapus file dari storage
- ✅ `getFileUrl()` - Get public URL file

### Integration
- ✅ **AjukanBansos.tsx** - Sudah terintegrasi dengan storage bucket
- ✅ **File validation** - Format dan ukuran file
- ✅ **Error handling** - Upload gagal dan retry
- ✅ **Progress feedback** - Toast notification

## 4. Cara Test

1. **Setup bucket** dengan menjalankan SQL script di Supabase Dashboard
2. **Login sebagai warga** di `http://localhost:8080`
3. **Buka menu "Ajukan Bansos"**
4. **Upload dokumen** - file akan tersimpan di storage bucket
5. **Submit pengajuan** - URL storage akan disimpan di database
6. **Cek di Supabase Dashboard** > Storage untuk melihat file yang diupload

## 5. Keuntungan Storage Bucket

- ✅ **Penyimpanan terpusat** - Semua file di satu tempat
- ✅ **Public access** - File bisa diakses langsung via URL
- ✅ **File management** - Mudah hapus/update file
- ✅ **Scalability** - Bisa handle banyak file
- ✅ **Security** - Policy-based access control
- ✅ **Performance** - CDN untuk akses cepat

## 6. Troubleshooting

### File tidak bisa diupload
- Cek apakah bucket sudah dibuat
- Cek policy permissions
- Cek ukuran file (maks 10MB untuk bansos, 5MB untuk profil)

### File tidak bisa diakses
- Cek apakah bucket public
- Cek URL file di database
- Cek policy "Public read access"

### Upload gagal
- Cek console browser untuk error message
- Cek network tab untuk HTTP status
- Cek Supabase logs untuk server error
