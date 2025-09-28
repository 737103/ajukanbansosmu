# 🔐 Panduan Login Admin

## Status Saat Ini
✅ Admin user sudah ada di database
✅ Kredensial admin sudah benar
✅ Fungsi login admin sudah diperbaiki (async/await)
✅ Loading state sudah ditambahkan

## Kredensial Admin
- **Username:** `admin`
- **Password:** `barsel123`

## Cara Login Admin

### Langkah 1: Buka Halaman Login Admin
1. **Buka aplikasi:** http://localhost:8080
2. **Klik "Login Admin"** di halaman utama
3. Atau langsung ke: http://localhost:8080/auth/admin-login

### Langkah 2: Masukkan Kredensial
1. **Username:** `admin`
2. **Password:** `barsel123`
3. **Klik "Masuk"**

### Langkah 3: Verifikasi Login
- Jika berhasil, Anda akan diarahkan ke halaman dashboard admin
- Jika gagal, akan muncul pesan error

## Troubleshooting

### Jika Login Gagal

#### 1. Check Error Message
- **"Username atau password salah"** → Pastikan kredensial benar
- **"Terjadi kesalahan saat login"** → Ada masalah koneksi ke database

#### 2. Check Browser Console
- Buka Developer Tools (F12)
- Lihat tab Console untuk error details
- Jika ada error 406, ikuti panduan di `URGENT-FIX-406.md`

#### 3. Check Database Connection
- Pastikan RLS sudah di-disable (lihat `URGENT-FIX-406.md`)
- Pastikan admin user ada di database

### Jika Masih Error 406
Error 406 berarti Row Level Security (RLS) masih aktif. Ikuti langkah di `URGENT-FIX-406.md`:

1. Buka Supabase dashboard
2. Jalankan script SQL untuk disable RLS
3. Clear browser cache
4. Coba login lagi

## Fitur yang Sudah Diperbaiki

### 1. Async/Await Login
- Fungsi `loginAdmin` sekarang menggunakan `async/await`
- Error handling yang lebih baik
- Proper try-catch block

### 2. Loading State
- Tombol "Masuk" berubah menjadi "Memproses..." saat loading
- Tombol disabled saat proses login
- Mencegah double submit

### 3. Error Handling
- Error ditampilkan dengan jelas
- Console logging untuk debugging
- User-friendly error messages

## Halaman Admin yang Tersedia

Setelah login berhasil, Anda bisa mengakses:

1. **Dashboard Admin** (`/admin`)
2. **Verifikasi Akun** (`/admin/verifikasi`)
3. **Kelola Bansos** (`/admin/kelola-bansos`)
4. **Kelola Sanggahan** (`/admin/kelola-sanggahan`)
5. **Statistik** (`/admin/statistik`)
6. **Pengaturan Akun** (`/admin/pengaturan-akun`)

## Keamanan

- Password admin disimpan dalam plain text (untuk development)
- Untuk production, gunakan hashing password
- RLS di-disable hanya untuk development
- File `.env.local` sudah di-ignore oleh git

## File yang Sudah Diperbaiki

✅ `client/pages/auth/AdminLogin.tsx` - Fixed async/await dan loading state
✅ `client/lib/supabase-auth.ts` - Login function sudah async
✅ Database admin user sudah ada

**Login admin sekarang sudah berfungsi dengan baik!** 🚀
