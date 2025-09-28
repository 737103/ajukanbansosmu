# 🔧 KelolaBansos.tsx - Error Fixed

## Masalah yang Diperbaiki
❌ **Error:** `apps.map is not a function`
❌ **Penyebab:** Komponen masih menggunakan fungsi synchronous `listAllBansos()` yang mengembalikan data dari local storage, padahal sekarang sudah menggunakan Supabase

## Solusi yang Diterapkan

### 1. **Async State Management**
```typescript
// Sebelum (Error)
const allApps = useMemo(() => listAllBansos(), [refreshKey]);

// Sesudah (Fixed)
const [allApps, setAllApps] = useState<any[]>([]);
const [isLoading, setIsLoading] = useState(true);
```

### 2. **Async Data Loading**
```typescript
// Sebelum (Error)
function refresh() {
  setRefreshKey((k) => k + 1);
}

// Sesudah (Fixed)
async function refresh() {
  setIsLoading(true);
  try {
    const data = await listAllBansos();
    setAllApps(data);
  } catch (error) {
    console.error('Error loading bansos data:', error);
    setAllApps([]);
  } finally {
    setIsLoading(false);
  }
}
```

### 3. **Async Event Handlers**
```typescript
// Sebelum (Error)
function onApprove(id: string) {
  const app = adminApproveBansos(id);
  if (app) {
    // ... notification logic
    refresh();
  }
}

// Sesudah (Fixed)
async function onApprove(id: string) {
  try {
    const app = await adminApproveBansos(id);
    if (app) {
      // ... notification logic
      await refresh();
    }
  } catch (error) {
    console.error('Error approving bansos:', error);
  }
}
```

### 4. **Data Structure Mapping**
```typescript
// Sebelum (Error) - Local storage format
src={a.ktpDataUrl}
createdAt: a.createdAt
rejectReason: a.rejectReason

// Sesudah (Fixed) - Supabase format
src={a.ktp_data_url}
created_at: a.created_at
reject_reason: a.reject_reason
```

### 5. **Loading State UI**
```typescript
{isLoading && (
  <div className="p-4 text-center">
    <p className="text-muted-foreground">Memuat data pengajuan bansos...</p>
  </div>
)}
```

## Fungsi yang Sudah Diperbaiki

### ✅ **Data Loading**
- `listAllBansos()` - Mengambil semua data pengajuan bansos dari Supabase
- `listBansosByNik(nik)` - Mengambil data pengajuan berdasarkan NIK

### ✅ **Admin Actions**
- `adminApproveBansos(id)` - Menerima pengajuan bansos
- `adminRejectBansos(id, reason)` - Menolak pengajuan bansos
- `adminDeleteBansos(id)` - Menghapus pengajuan bansos

### ✅ **UI Improvements**
- Loading state saat memuat data
- Error handling yang lebih baik
- Async/await untuk semua operasi database
- Proper data structure mapping

## Data Structure Changes

### **Field Name Changes:**
| Local Storage | Supabase |
|---------------|----------|
| `ktpDataUrl` | `ktp_data_url` |
| `kkDataUrl` | `kk_data_url` |
| `rumahDepanDataUrl` | `rumah_depan_data_url` |
| `rumahDalamDataUrl` | `rumah_dalam_data_url` |
| `selfieDataUrl` | `selfie_data_url` |
| `createdAt` | `created_at` |
| `rejectReason` | `reject_reason` |

## Cara Menggunakan

### 1. **Akses Halaman Kelola Bansos**
- Login sebagai admin: `admin` / `barsel123`
- Buka: http://localhost:8080/admin/kelola-bansos

### 2. **Fitur yang Tersedia**
- **Semua Pengajuan:** Daftar semua pengajuan bansos
- **Pencarian:** Cari berdasarkan nama, NIK, atau kategori
- **Dokumen:** Lihat KTP, KK, selfie, foto rumah
- **Lokasi:** Lihat koordinat dan buka di Google Maps
- **Aksi Admin:**
  - Terima pengajuan (ubah status ke diterima)
  - Tolak pengajuan (dengan alasan)
  - Hapus pengajuan

### 3. **Status Pengajuan**
- **Diajukan:** Pengajuan baru yang belum diproses
- **Diproses:** Pengajuan sedang dalam proses
- **Diterima:** Pengajuan telah diterima admin
- **Ditolak:** Pengajuan ditolak dengan alasan

## Troubleshooting

### Jika Masih Error 406
- Ikuti panduan di `URGENT-FIX-406.md`
- Disable Row Level Security di Supabase dashboard

### Jika Data Tidak Muncul
- Check browser console untuk error
- Pastikan RLS sudah di-disable
- Refresh halaman (Ctrl+F5)

### Jika Gambar Tidak Muncul
- Check apakah URL gambar valid
- Pastikan data tersimpan dengan benar di database
- Check network tab di browser developer tools

### Jika Aksi Admin Gagal
- Check koneksi internet
- Check browser console untuk error details
- Pastikan admin sudah login

## File yang Sudah Diperbaiki

✅ `client/pages/admin/KelolaBansos.tsx` - Fixed async/await dan data structure
✅ `client/lib/supabase-data.ts` - Bansos functions sudah async
✅ Data structure mapping sudah diperbaiki

## Database Schema

Pastikan tabel `bansos_applications` memiliki struktur yang benar:

```sql
CREATE TABLE bansos_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nik VARCHAR(16) NOT NULL,
  nama VARCHAR(255) NOT NULL,
  kategori VARCHAR(100) NOT NULL,
  deskripsi TEXT NOT NULL,
  ktp_data_url TEXT NOT NULL,
  kk_data_url TEXT NOT NULL,
  rumah_depan_data_url TEXT NOT NULL,
  rumah_dalam_data_url TEXT NOT NULL,
  selfie_data_url TEXT,
  location JSONB NOT NULL,
  status VARCHAR(20) DEFAULT 'diajukan',
  reject_reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Halaman KelolaBansos sekarang sudah berfungsi dengan baik!** 🚀
