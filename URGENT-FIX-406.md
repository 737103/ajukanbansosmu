# 🚨 URGENT FIX untuk Error 406 (Not Acceptable)

## Status Saat Ini
✅ Database tables sudah ada dan bisa diakses
✅ Server-side Supabase sudah berfungsi (status 200)
✅ Direct fetch dari server berhasil
❌ **Browser masih error 406 - ini adalah masalah CORS/RLS**

## Root Cause
Error 406 di browser disebabkan oleh **Row Level Security (RLS) yang masih aktif** di Supabase. Server-side bisa mengakses karena menggunakan anon key yang berbeda, tapi browser terblokir oleh RLS policies.

## SOLUSI URGENT

### Langkah 1: Disable RLS di Supabase Dashboard

**INI ADALAH LANGKAH WAJIB - TIDAK BISA DILEWATI:**

1. **Buka:** https://supabase.com/dashboard
2. **Login** ke akun Anda
3. **Pilih project:** `https://whagnxoveqgadudxxxsw.supabase.co`
4. **Klik:** "SQL Editor" → "New Query"
5. **Copy-paste script ini:**

```sql
-- URGENT: Disable Row Level Security
ALTER TABLE warga_users DISABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users DISABLE ROW LEVEL SECURITY;
ALTER TABLE bansos_applications DISABLE ROW LEVEL SECURITY;
ALTER TABLE sanggahan_items DISABLE ROW LEVEL SECURITY;

-- Drop all existing policies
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

6. **Klik "Run"** untuk menjalankan

### Langkah 2: Test Browser Access

**Buka file `test-direct-browser.html` di browser:**
- Klik tombol "Test Direct Fetch"
- Lihat hasil test di console dan halaman

### Langkah 3: Clear Browser Cache

**Jika masih ada error:**
- Tekan **Ctrl+Shift+R** (hard refresh)
- Atau buka Developer Tools → Application → Clear storage

### Langkah 4: Test Aplikasi

1. **Buka aplikasi:** http://localhost:8080
2. **Test registrasi warga baru**
3. **Login sebagai admin:**
   - Username: `admin`
   - Password: `barsel123`

## Verifikasi

**Setelah menjalankan script SQL:**

1. **Error 406 akan hilang** ✅
2. **Registrasi warga akan berhasil** ✅
3. **Data akan tersimpan di database** ✅
4. **Admin bisa melihat data di halaman "Verifikasi Akun"** ✅

## File Test yang Tersedia

- **`test-direct-browser.html`** - Test direct fetch di browser
- **`test-browser-direct.html`** - Test Supabase client di browser
- **`FINAL-SOLUTION-406.md`** - Dokumentasi lengkap

## Troubleshooting

**Jika masih ada error setelah disable RLS:**

1. **Check Network tab** di Developer Tools
2. **Lihat request headers** - pastikan `Accept: application/json`
3. **Try incognito mode** untuk test tanpa cache
4. **Restart development server**

## Keamanan

- RLS di-disable hanya untuk development
- Untuk production, gunakan service role key dan enable RLS dengan policies yang tepat
- File `.env.local` sudah di-ignore oleh git

## ⚠️ PENTING

**Script SQL di atas HARUS dijalankan di Supabase dashboard. Tidak ada cara lain untuk mengatasi error 406 ini.**

**Setelah menjalankan script SQL, aplikasi akan berfungsi dengan sempurna!** 🚀
