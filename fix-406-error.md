# Mengatasi Error 406 (Not Acceptable) di Supabase

## Masalah
Error 406 (Not Acceptable) terjadi ketika browser tidak bisa mengakses database Supabase. Ini biasanya disebabkan oleh:

1. **Row Level Security (RLS) masih aktif**
2. **Headers yang tidak sesuai**
3. **CORS issues**

## Solusi

### 1. Disable Row Level Security (RLS)

**Jalankan SQL berikut di Supabase Dashboard:**

1. Buka https://supabase.com/dashboard
2. Pilih project Anda
3. Klik **"SQL Editor"** → **"New Query"**
4. Copy-paste script berikut:

```sql
-- Disable Row Level Security
ALTER TABLE warga_users DISABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users DISABLE ROW LEVEL SECURITY;
ALTER TABLE bansos_applications DISABLE ROW LEVEL SECURITY;
ALTER TABLE sanggahan_items DISABLE ROW LEVEL SECURITY;

-- Drop existing policies (if any)
DROP POLICY IF EXISTS "Warga can view own data" ON warga_users;
DROP POLICY IF EXISTS "Admin can view all warga" ON warga_users;
DROP POLICY IF EXISTS "Admin can update warga" ON warga_users;
DROP POLICY IF EXISTS "Admin can delete warga" ON warga_users;
DROP POLICY IF EXISTS "Admin can view own data" ON admin_users;
DROP POLICY IF EXISTS "Admin can update own data" ON admin_users;
DROP POLICY IF EXISTS "Warga can view own bansos" ON bansos_applications;
DROP POLICY IF EXISTS "Admin can view all bansos" ON bansos_applications;
DROP POLICY IF EXISTS "Warga can insert own bansos" ON bansos_applications;
DROP POLICY IF EXISTS "Warga can update own bansos" ON bansos_applications;
DROP POLICY IF EXISTS "Warga can delete own bansos" ON bansos_applications;
DROP POLICY IF EXISTS "Admin can update all bansos" ON bansos_applications;
DROP POLICY IF EXISTS "Warga can view own sanggahan" ON sanggahan_items;
DROP POLICY IF EXISTS "Admin can view all sanggahan" ON sanggahan_items;
DROP POLICY IF EXISTS "Warga can insert own sanggahan" ON sanggahan_items;
DROP POLICY IF EXISTS "Warga can update own sanggahan" ON sanggahan_items;
DROP POLICY IF EXISTS "Warga can delete own sanggahan" ON sanggahan_items;
DROP POLICY IF EXISTS "Admin can update all sanggahan" ON sanggahan_items;
DROP POLICY IF EXISTS "Admin can delete all sanggahan" ON sanggahan_items;
```

5. Klik **"Run"** untuk menjalankan

### 2. Test Browser Access

**Buka file `test-browser-direct.html` di browser untuk test:**

1. Buka file `test-browser-direct.html` di browser
2. Klik tombol **"Test Supabase"**
3. Lihat hasil test di console dan halaman

### 3. Clear Browser Cache

**Jika masih ada error:**

1. Tekan **Ctrl+Shift+R** (hard refresh)
2. Atau buka **Developer Tools** (F12) → **Application** → **Storage** → **Clear storage**

### 4. Restart Development Server

```bash
# Stop server
taskkill /f /im node.exe

# Start server
pnpm dev
```

## Verifikasi

**Setelah menjalankan solusi di atas:**

1. **Buka aplikasi:** http://localhost:8080
2. **Test registrasi warga baru**
3. **Login sebagai admin:**
   - Username: `admin`
   - Password: `barsel123`
4. **Verifikasi data tersimpan** di halaman "Verifikasi Akun"

## Troubleshooting

**Jika masih ada error 406:**

1. **Check Network tab** di Developer Tools
2. **Lihat request headers** - pastikan `Accept: application/json`
3. **Check response** - lihat error message yang detail
4. **Try incognito mode** untuk test tanpa cache

**Error yang mungkin muncul:**
- `406 Not Acceptable` → RLS masih aktif atau headers salah
- `401 Unauthorized` → API key salah atau expired
- `404 Not Found` → Table tidak ada atau nama salah

## File yang Sudah Diperbaiki

✅ `client/lib/supabase.ts` - Updated headers dan konfigurasi
✅ `client/pages/auth/Register.tsx` - Fixed async/await dan loading state
✅ `test-browser-direct.html` - Test file untuk browser
✅ `disable-rls.sql` - Script untuk disable RLS

**Aplikasi sekarang sudah siap digunakan!** 🚀
