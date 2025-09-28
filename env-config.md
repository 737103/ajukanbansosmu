# Konfigurasi Environment Variables untuk Supabase

## File .env.local

Buat file `.env.local` di root project dengan isi berikut:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://whagnxoveqgadudxxxsw.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndoYWdueG92ZXFnYWR1ZHh4eHN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkwMTY1MjcsImV4cCI6MjA3NDU5MjUyN30.cXq2pkuY8V10ymWrW9KjEL4M_S-J8EnwvXgkGQJfOGA

# Server-side Supabase (optional - for server operations)
SUPABASE_URL=https://whagnxoveqgadudxxxsw.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndoYWdueG92ZXFnYWR1ZHh4eHN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkwMTY1MjcsImV4cCI6MjA3NDU5MjUyN30.cXq2pkuY8V10ymWrW9KjEL4M_S-J8EnwvXgkGQJfOGA

# For production, use service role key instead of anon key
# SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

## File .env (untuk production)

Buat file `.env` di root project dengan isi berikut:

```env
# Production Supabase Configuration
VITE_SUPABASE_URL=https://whagnxoveqgadudxxxsw.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndoYWdueG92ZXFnYWR1ZHh4eHN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkwMTY1MjcsImV4cCI6MjA3NDU5MjUyN30.cXq2pkuY8V10ymWrW9KjEL4M_S-J8EnwvXgkGQJfOGA

# Server-side Supabase
SUPABASE_URL=https://whagnxoveqgadudxxxsw.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndoYWdueG92ZXFnYWR1ZHh4eHN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkwMTY1MjcsImV4cCI6MjA3NDU5MjUyN30.cXq2pkuY8V10ymWrW9KjEL4M_S-J8EnwvXgkGQJfOGA

# Untuk production, gunakan service role key
# SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

## Cara Menggunakan

1. **Buat file `.env.local`** di root project (sama level dengan package.json)
2. **Copy isi dari file ini** ke `.env.local`
3. **Restart development server** dengan `pnpm dev`

## Penjelasan Variabel

- `VITE_SUPABASE_URL`: URL Supabase project Anda
- `VITE_SUPABASE_ANON_KEY`: Anonymous key untuk client-side operations
- `SUPABASE_URL`: URL Supabase untuk server-side operations
- `SUPABASE_ANON_KEY`: Anonymous key untuk server-side operations
- `SUPABASE_SERVICE_ROLE_KEY`: Service role key untuk production (opsional)

## Keamanan

- File `.env.local` sudah di-ignore oleh git (aman untuk development)
- File `.env` untuk production (jangan commit ke git)
- Service role key hanya untuk production dan server-side operations

## Troubleshooting

Jika masih ada error 406/401:
1. Pastikan file `.env.local` sudah dibuat
2. Restart development server
3. Clear browser cache
4. Jalankan script disable RLS di Supabase dashboard
