# Manual Storage Bucket Setup

Karena ada permission issue dengan SQL script, mari setup storage bucket secara manual melalui Supabase Dashboard.

## Step 1: Buka Supabase Dashboard

1. **Login ke Supabase Dashboard** di https://supabase.com/dashboard
2. **Pilih project** Anda
3. **Buka tab "Storage"** di sidebar kiri

## Step 2: Create Buckets

### Bucket 1: bansos-documents
1. **Klik "New bucket"**
2. **Name:** `bansos-documents`
3. **Public bucket:** ✅ **Check** (untuk akses public)
4. **File size limit:** `10485760` (10MB)
5. **Allowed MIME types:** `image/jpeg,image/jpg,image/png,image/webp,image/gif`
6. **Klik "Create bucket"**

### Bucket 2: sanggahan-documents
1. **Klik "New bucket"**
2. **Name:** `sanggahan-documents`
3. **Public bucket:** ✅ **Check** (untuk akses public)
4. **File size limit:** `10485760` (10MB)
5. **Allowed MIME types:** `image/jpeg,image/jpg,image/png,image/webp,image/gif`
6. **Klik "Create bucket"**

### Bucket 3: warga-profiles
1. **Klik "New bucket"**
2. **Name:** `warga-profiles`
3. **Public bucket:** ✅ **Check** (untuk akses public)
4. **File size limit:** `5242880` (5MB)
5. **Allowed MIME types:** `image/jpeg,image/jpg,image/png,image/webp`
6. **Klik "Create bucket"**

## Step 3: Setup Policies (Optional)

Jika ingin setup policies secara manual:

1. **Buka tab "Authentication" > "Policies"**
2. **Pilih table "storage.objects"**
3. **Klik "New Policy"**

### Policy untuk Public Read Access:
- **Policy name:** `Public read access for bansos documents`
- **Operation:** `SELECT`
- **Target roles:** `public`
- **USING expression:** `bucket_id = 'bansos-documents'`

### Policy untuk Authenticated Upload:
- **Policy name:** `Authenticated users can upload bansos documents`
- **Operation:** `INSERT`
- **Target roles:** `authenticated`
- **WITH CHECK expression:** `bucket_id = 'bansos-documents' AND auth.role() = 'authenticated'`

## Step 4: Test Upload

Setelah bucket dibuat, test upload:

1. **Buka aplikasi** di `http://localhost:8080`
2. **Login sebagai warga**
3. **Buka menu "Ajukan Bansos"**
4. **Upload dokumen** - seharusnya berhasil sekarang

## Step 5: Verify Setup

### Cek di Supabase Dashboard:
1. **Storage tab** - Lihat bucket yang dibuat
2. **Upload file** - Test upload file kecil
3. **Public URL** - Cek apakah file bisa diakses via URL

### Cek di Browser Console:
1. **Buka F12** di aplikasi
2. **Copy script** dari `check-storage-status.js`
3. **Jalankan:** `checkStorageStatus()`

## Troubleshooting

### Upload Gagal:
- ✅ Cek apakah bucket sudah dibuat
- ✅ Cek apakah bucket public
- ✅ Cek file size (maks 5-10MB)
- ✅ Cek file format (JPG/PNG/WebP)

### File Tidak Tampil:
- ✅ Cek URL di database
- ✅ Cek apakah file ada di storage
- ✅ Cek network tab untuk HTTP status
- ✅ Test akses URL langsung di browser

### Permission Error:
- ✅ Gunakan manual setup via Dashboard
- ✅ Cek apakah user memiliki akses ke project
- ✅ Cek apakah project sudah aktif

## Expected Results

Setelah setup selesai:
- ✅ **3 bucket** terlihat di Storage tab
- ✅ **Upload berhasil** di aplikasi
- ✅ **File tersimpan** di bucket
- ✅ **Public URL** bisa diakses
- ✅ **Gambar tampil** di halaman admin

## Alternative: Use Existing Bucket

Jika sudah ada bucket yang bisa digunakan:
1. **Cek bucket existing** di Storage tab
2. **Update bucket name** di `client/lib/storage.ts`
3. **Test upload** dengan bucket yang ada

**Setup manual ini lebih aman dan tidak memerlukan permission admin!** 🎉
