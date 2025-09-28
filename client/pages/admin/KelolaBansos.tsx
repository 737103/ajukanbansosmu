import AppLayout from "@/components/layout/AppLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { listAllBansos } from "@/lib/data";
import {
  adminApproveBansos,
  adminDeleteBansos,
  adminRejectBansos,
} from "@/lib/admin-bansos";
import { addNotification } from "@/lib/notifications";
import { useEffect, useState } from "react";

function handleImageError(e: React.SyntheticEvent<HTMLImageElement, Event>) {
  e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2Y3ZjdmNyIvPjx0ZXh0IHg9IjUwIiB5PSI1MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+SW1hZ2UgRXJyb3I8L3RleHQ+PC9zdmc+';
}

export default function KelolaBansos() {
  const [searchTerm, setSearchTerm] = useState("");
  const [allApps, setAllApps] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const apps = allApps.filter(app => {
    if (!searchTerm.trim()) return true;
    
    const term = searchTerm.toLowerCase();
    return app.nama.toLowerCase().includes(term) ||
           app.nik.toLowerCase().includes(term) ||
           app.kategori.toLowerCase().includes(term);
  });

  async function refresh() {
    setIsLoading(true);
    try {
      const data = await listAllBansos();
      console.log('Bansos data loaded:', data);
      console.log('First item details:', data[0]);
      console.log('Nama field:', data[0]?.nama);
      setAllApps(data);
    } catch (error) {
      console.error('Error loading bansos data:', error);
      setAllApps([]);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    refresh();
    
    // Listen for bansos status updates from other pages
    const handleBansosUpdate = () => {
      refresh();
    };
    
    window.addEventListener('bansosStatusUpdated', handleBansosUpdate);
    
    return () => {
      window.removeEventListener('bansosStatusUpdated', handleBansosUpdate);
    };
  }, []);

  async function onApprove(id: string) {
    try {
      const app = await adminApproveBansos(id);
      if (app) {
        addNotification(
          app.nik,
          `🎉 Selamat! Pengajuan bansos (${app.kategori}) Anda telah DITERIMA oleh admin. Silakan tunggu informasi lebih lanjut.`,
        );
        await refresh();
        alert(`✅ Pengajuan bansos dari ${app.nama} (${app.nik}) telah diterima. Notifikasi telah dikirim ke ${app.nama}.`);
      }
    } catch (error) {
      console.error('Error approving bansos:', error);
    }
  }

  async function onReject(id: string) {
    const reason = window.prompt("Alasan penolakan:") || "";
    if (!reason.trim()) return;
    
    try {
      const app = await adminRejectBansos(id, reason.trim());
      if (app) {
        addNotification(
          app.nik,
          `❌ Maaf, pengajuan bansos (${app.kategori}) Anda telah DITOLAK. Alasan: ${reason.trim()}. Silakan ajukan kembali dengan melengkapi persyaratan yang kurang.`,
        );
        await refresh();
        alert(`❌ Pengajuan bansos dari ${app.nama} (${app.nik}) telah ditolak. Notifikasi telah dikirim ke ${app.nama}.`);
      }
    } catch (error) {
      console.error('Error rejecting bansos:', error);
    }
  }

  async function onDelete(id: string) {
    if (!confirm("Hapus pengajuan ini?")) return;
    
    try {
      await adminDeleteBansos(id);
      await refresh();
    } catch (error) {
      console.error('Error deleting bansos:', error);
    }
  }

  return (
    <AppLayout>
      <div className="mb-4">
        <Link to="/admin">
          <Button
            size="sm"
            className="bg-amber-500 text-white hover:bg-amber-500/90"
          >
            ← Kembali ke Dasbor
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle>Semua Pengajuan Bansos</CardTitle>
            <div className="w-full sm:w-80">
              <Input
                placeholder="Cari berdasarkan Nama, NIK, atau Jenis Bantuan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
          </div>
          {searchTerm && (
            <p className="text-sm text-muted-foreground mt-2">
              Menampilkan {apps.length} dari {allApps.length} pengajuan
            </p>
          )}
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Memuat data pengajuan bansos...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {apps.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  {searchTerm ? `Tidak ditemukan pengajuan yang sesuai dengan "${searchTerm}".` : "Belum ada pengajuan."}
                </p>
              )}
              {apps.map((a) => (
              <div key={a.id} className="rounded-lg border p-4 bg-white shadow-sm">
                {/* Header dengan data warga */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {a.nama && a.nama.trim() !== '' ? a.nama : 'Nama tidak tersedia'}
                      </h3>
                      <Badge 
                        variant={a.status === "diterima" ? "default" : 
                                a.status === "ditolak" ? "destructive" : "secondary"}
                        className="text-xs"
                      >
                        {a.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                      <p><span className="font-medium">NIK:</span> {a.nik}</p>
                      <p><span className="font-medium">Kategori:</span> {a.kategori}</p>
                      <p><span className="font-medium">Tanggal Ajuan:</span> {new Date(a.created_at).toLocaleString()}</p>
                      <p><span className="font-medium">Lokasi:</span> {a.location.lat.toFixed(6)}, {a.location.lng.toFixed(6)}</p>
                    </div>
                    {a.reject_reason && a.status === "ditolak" && (
                      <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded">
                        <p className="text-sm text-red-700">
                          <span className="font-medium">Alasan ditolak:</span> {a.reject_reason}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Deskripsi */}
                <div className="mb-4">
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded border">
                    <span className="font-medium">Deskripsi:</span> {a.deskripsi}
                  </p>
                </div>

                {/* Dokumen dengan modal */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Dokumen Pendukung</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    {/* KTP */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <div className="cursor-pointer group">
                          <img
                            src={a.ktp_data_url}
                            alt="KTP"
                            className="w-full h-32 object-contain rounded border hover:shadow-md transition-shadow"
                            onError={handleImageError}
                          />
                          <p className="text-xs text-muted-foreground mt-1 text-center">KTP</p>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>KTP - {a.nama}</DialogTitle>
                        </DialogHeader>
                        <img
                          src={a.ktp_data_url}
                          alt="KTP"
                          className="w-full h-auto rounded"
                          onError={handleImageError}
                        />
                      </DialogContent>
                    </Dialog>

                    {/* Kartu Keluarga */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <div className="cursor-pointer group">
                          <img
                            src={a.kk_data_url}
                            alt="KK"
                            className="w-full h-32 object-contain rounded border hover:shadow-md transition-shadow"
                            onError={handleImageError}
                          />
                          <p className="text-xs text-muted-foreground mt-1 text-center">Kartu Keluarga</p>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>Kartu Keluarga - {a.nama}</DialogTitle>
                        </DialogHeader>
                        <img
                          src={a.kk_data_url}
                          alt="KK"
                          className="w-full h-auto rounded"
                          onError={handleImageError}
                        />
                      </DialogContent>
                    </Dialog>

                    {/* Selfie KTP */}
                    {a.selfie_data_url && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <div className="cursor-pointer group">
                            <img
                              src={a.selfie_data_url}
                              alt="Selfie KTP"
                              className="w-full h-32 object-contain rounded border hover:shadow-md transition-shadow"
                              onError={handleImageError}
                            />
                            <p className="text-xs text-muted-foreground mt-1 text-center">Selfie dengan E-KTP</p>
                          </div>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl">
                          <DialogHeader>
                            <DialogTitle>Selfie dengan E-KTP - {a.nama}</DialogTitle>
                          </DialogHeader>
                          <img
                            src={a.selfie_data_url}
                            alt="Selfie KTP"
                            className="w-full h-auto rounded"
                            onError={handleImageError}
                          />
                        </DialogContent>
                      </Dialog>
                    )}

                    {/* Rumah Tampak Depan */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <div className="cursor-pointer group">
                          <img
                            src={a.rumah_depan_data_url}
                            alt="Depan"
                            className="w-full h-32 object-contain rounded border hover:shadow-md transition-shadow"
                            onError={handleImageError}
                          />
                          <p className="text-xs text-muted-foreground mt-1 text-center">Rumah Tampak Depan</p>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>Rumah Tampak Depan - {a.nama}</DialogTitle>
                        </DialogHeader>
                        <img
                          src={a.rumah_depan_data_url}
                          alt="Depan"
                          className="w-full h-auto rounded"
                          onError={handleImageError}
                        />
                      </DialogContent>
                    </Dialog>

                    {/* Rumah Tampak Dalam */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <div className="cursor-pointer group">
                          <img
                            src={a.rumah_dalam_data_url}
                            alt="Dalam"
                            className="w-full h-32 object-contain rounded border hover:shadow-md transition-shadow"
                            onError={handleImageError}
                          />
                          <p className="text-xs text-muted-foreground mt-1 text-center">Rumah Tampak Dalam</p>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>Rumah Tampak Dalam - {a.nama}</DialogTitle>
                        </DialogHeader>
                        <img
                          src={a.rumah_dalam_data_url}
                          alt="Dalam"
                          className="w-full h-auto rounded"
                          onError={handleImageError}
                        />
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>

                {/* Lokasi Rumah */}
                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">📍 Lokasi Rumah</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <p><span className="font-medium">Latitude:</span> {a.location.lat.toFixed(6)}</p>
                    <p><span className="font-medium">Longitude:</span> {a.location.lng.toFixed(6)}</p>
                  </div>
                  <div className="mt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(`https://www.google.com/maps?q=${a.location.lat},${a.location.lng}`, '_blank')}
                      className="text-xs"
                    >
                      🗺️ Lihat di Google Maps
                    </Button>
                  </div>
                </div>

                {/* Tombol Aksi */}
                <div className="flex flex-wrap gap-2 pt-3 border-t">
                  <Button 
                    size="sm" 
                    onClick={() => onApprove(a.id)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    ✅ Terima
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => onReject(a.id)}
                  >
                    ❌ Tolak
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onDelete(a.id)}
                  >
                    🗑️ Hapus
                  </Button>
                </div>
              </div>
            ))}
            </div>
          )}
        </CardContent>
      </Card>
    </AppLayout>
  );
}
