# Panduan Migrasi Data ke Supabase Storage

## 1. Setup Storage Bucket

Sebelum migrasi, pastikan storage bucket sudah dibuat:

1. **Buka Supabase Dashboard** > SQL Editor
2. **Jalankan script** `setup-storage-bucket.sql`
3. **Verifikasi bucket** sudah dibuat di Storage tab

## 2. Migrasi Data yang Sudah Ada

### Opsi A: Manual Migration (Recommended)

Jika Anda memiliki data yang sudah ada dengan data URL, jalankan script migrasi:

1. **Buka browser console** di aplikasi (F12)
2. **Copy dan paste** script dari `migrate-to-storage.js`
3. **Jalankan command:**
   ```javascript
   runMigrations()
   ```

### Opsi B: Fresh Start

Jika Anda ingin mulai fresh tanpa data lama:

1. **Hapus semua data** dari tabel:
   ```sql
   DELETE FROM bansos_applications;
   DELETE FROM sanggahan_items;
   ```
2. **Mulai upload** dokumen baru dengan storage bucket

## 3. Fitur yang Sudah Terintegrasi

### ✅ AjukanBansos.tsx
- **Upload dokumen** ke `bansos-documents` bucket
- **Format support:** JPG/PNG/WebP (maks 5MB)
- **Folder structure:** ktp/, kk/, rumah-depan/, rumah-dalam/, selfie/
- **Error handling** untuk upload gagal

### ✅ Sanggahan.tsx  
- **Upload bukti** ke `sanggahan-documents` bucket
- **Format support:** JPG/PNG/WebP (maks 5MB)
- **Folder structure:** bukti/
- **Error handling** untuk upload gagal

### ✅ Display Images
- **KelolaBansos.tsx** - Menampilkan gambar dari storage URL
- **KelolaSanggahan.tsx** - Menampilkan bukti dari storage URL
- **Error handling** untuk gambar yang tidak bisa dimuat

## 4. Keuntungan Storage Bucket

### Sebelum (Data URL):
- ❌ **Database besar** - Data URL bisa 1-5MB per gambar
- ❌ **Query lambat** - Database harus load data URL besar
- ❌ **Memory usage** - Browser harus decode data URL
- ❌ **Tidak scalable** - Database akan penuh dengan gambar

### Sesudah (Storage Bucket):
- ✅ **Database ringan** - Hanya menyimpan URL (beberapa KB)
- ✅ **Query cepat** - Database hanya load metadata
- ✅ **CDN support** - Gambar di-cache di CDN
- ✅ **Scalable** - Storage terpisah dari database
- ✅ **File management** - Mudah hapus/update file
- ✅ **Security** - Policy-based access control

## 5. Struktur Storage

```
bansos-documents/
├── ktp/
│   ├── 1703123456789_abc123.jpg
│   └── 1703123456790_def456.jpg
├── kk/
│   ├── 1703123456789_abc123.jpg
│   └── 1703123456790_def456.jpg
├── rumah-depan/
│   ├── 1703123456789_abc123.jpg
│   └── 1703123456790_def456.jpg
├── rumah-dalam/
│   ├── 1703123456789_abc123.jpg
│   └── 1703123456790_def456.jpg
└── selfie/
    ├── 1703123456789_abc123.jpg
    └── 1703123456790_def456.jpg

sanggahan-documents/
└── bukti/
    ├── 1703123456789_abc123.jpg
    └── 1703123456790_def456.jpg

warga-profiles/
└── profiles/
    ├── 1703123456789_abc123.jpg
    └── 1703123456790_def456.jpg
```

## 6. Monitoring & Maintenance

### Cek Storage Usage
1. **Buka Supabase Dashboard** > Storage
2. **Lihat usage** per bucket
3. **Monitor file count** dan total size

### Cleanup Old Files
```sql
-- Hapus file yang tidak terpakai (opsional)
-- Jalankan di SQL Editor untuk cleanup
```

### Backup Strategy
- **Database backup** - Backup tabel aplikasi
- **Storage backup** - Supabase otomatis backup storage
- **Export data** - Export URL untuk referensi

## 7. Troubleshooting

### Upload Gagal
- ✅ Cek apakah bucket sudah dibuat
- ✅ Cek policy permissions
- ✅ Cek ukuran file (maks 5-10MB)
- ✅ Cek format file (JPG/PNG/WebP)

### Gambar Tidak Tampil
- ✅ Cek URL di database
- ✅ Cek apakah file ada di storage
- ✅ Cek policy "Public read access"
- ✅ Cek network tab untuk HTTP status

### Migration Error
- ✅ Cek console browser untuk error
- ✅ Cek Supabase logs
- ✅ Cek apakah storage bucket sudah setup
- ✅ Cek permissions untuk upload

## 8. Performance Tips

### Optimize Images
- **Compress images** sebelum upload
- **Use WebP format** untuk size yang lebih kecil
- **Resize images** ke ukuran yang wajar (max 1920x1080)

### CDN Benefits
- **Global CDN** - Gambar di-cache di server terdekat
- **Fast loading** - Gambar load lebih cepat
- **Bandwidth saving** - Mengurangi bandwidth usage

## 9. Security Considerations

### Public Access
- **Bucket public** - File bisa diakses langsung via URL
- **No authentication** - Tidak perlu login untuk lihat gambar
- **Policy-based** - Access control via RLS policies

### Private Access (Optional)
Jika ingin private access:
```sql
-- Set bucket private
UPDATE storage.buckets SET public = false WHERE id = 'bansos-documents';

-- Add authentication policy
CREATE POLICY "Authenticated users can view documents" ON storage.objects
FOR SELECT USING (auth.role() = 'authenticated');
```

## 10. Next Steps

1. **Setup storage bucket** dengan SQL script
2. **Test upload** di aplikasi
3. **Migrate existing data** (jika ada)
4. **Monitor usage** dan performance
5. **Optimize images** untuk size yang lebih kecil

**Aplikasi sekarang menggunakan Supabase Storage untuk semua dokumen gambar!** 🎉
