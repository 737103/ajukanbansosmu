import AppLayout from "@/components/layout/AppLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  listAllSanggahan,
  adminUpdateSanggahanStatus,
  getBansosByNik,
  adminDeleteSanggahan
} from "@/lib/data";
import { adminRejectBansos } from "@/lib/admin-bansos";
import { addNotification } from "@/lib/notifications";
import { getWargaByNik } from "@/lib/auth";
import { useEffect, useState } from "react";

// Helper function to get warga name by NIK
async function getWargaName(nik: string): Promise<string> {
  try {
    const warga = await getWargaByNik(nik);
    return warga?.nama || nik;
  } catch (error) {
    console.error('Error fetching warga name:', error);
    return nik;
  }
}

function handleImageError(e: React.SyntheticEvent<HTMLImageElement, Event>) {
  e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2Y3ZjdmNyIvPjx0ZXh0IHg9IjUwIiB5PSI1MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+SW1hZ2UgRXJyb3I8L3RleHQ+PC9zdmc+';
}

export default function KelolaSanggahan() {
  const [selectedSanggahan, setSelectedSanggahan] = useState<string | null>(null);
  const [adminResponse, setAdminResponse] = useState("");
  const [showResponseDialog, setShowResponseDialog] = useState(false);
  const [pendingAction, setPendingAction] = useState<"diterima" | "ditolak" | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [sanggahanToDelete, setSanggahanToDelete] = useState<string | null>(null);
  const [sanggahan, setSanggahan] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [wargaNames, setWargaNames] = useState<Record<string, string>>({});

  async function refresh() {
    setIsLoading(true);
    try {
      const data = await listAllSanggahan();
      setSanggahan(data);
      
      // Load warga names for all unique NIKs
      const uniqueNiks = new Set<string>();
      data.forEach(s => {
        uniqueNiks.add(s.pengaju_nik);
        uniqueNiks.add(s.target_nik);
      });
      
      const namePromises = Array.from(uniqueNiks).map(async (nik) => {
        const name = await getWargaName(nik);
        return { nik, name };
      });
      
      const nameResults = await Promise.all(namePromises);
      const nameMap: Record<string, string> = {};
      nameResults.forEach(({ nik, name }) => {
        nameMap[nik] = name;
      });
      
      setWargaNames(nameMap);
    } catch (error) {
      console.error('Error loading sanggahan data:', error);
      setSanggahan([]);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  function handleAction(id: string, action: "diterima" | "ditolak" | "diproses") {
    if (action === "ditolak") {
      setSelectedSanggahan(id);
      setPendingAction("ditolak");
      setShowResponseDialog(true);
      return;
    }

    executeAction(id, action);
  }

  async function executeAction(id: string, action: "diterima" | "ditolak" | "diproses", reason?: string) {
    try {
      const sanggahanItem = await adminUpdateSanggahanStatus(id, action, reason);
      if (!sanggahanItem) return;

      // Jika sanggahan diterima, ubah status bansos target menjadi ditolak
      if (action === "diterima") {
        console.log('Sanggahan diterima, mencari bansos target dengan NIK:', sanggahanItem.target_nik);
        const targetBansos = await getBansosByNik(sanggahanItem.target_nik);
        console.log('Target bansos ditemukan:', targetBansos);
        
        if (targetBansos.length > 0) {
          // Update semua bansos aplikasi target yang masih aktif (diterima/diproses)
          for (const bansos of targetBansos) {
            console.log(`Checking bansos ${bansos.id} with status: ${bansos.status}`);
            if (bansos.status === "diterima" || bansos.status === "diproses") {
              console.log(`Rejecting bansos ${bansos.id} using adminRejectBansos`);
              const rejectedBansos = await adminRejectBansos(bansos.id, "Ditolak berdasarkan sanggahan yang diterima");
              console.log('Reject result:', rejectedBansos);
              
              if (rejectedBansos) {
                console.log(`✅ Successfully rejected bansos ${bansos.id} for NIK ${sanggahanItem.target_nik}`);
                // Kirim notifikasi ke target warga
                addNotification(
                  sanggahanItem.target_nik,
                  `❌ Pengajuan bansos Anda telah ditolak berdasarkan sanggahan yang diterima.`
                );
              } else {
                console.error(`❌ Failed to reject bansos ${bansos.id} for NIK ${sanggahanItem.target_nik}`);
              }
            }
          }
        }
        
        // Alert konfirmasi untuk admin
        alert(`✅ Sanggahan telah diterima. Status bansos target (${sanggahanItem.target_nik}) telah diubah menjadi ditolak.`);
      }

      // Kirim notifikasi ke pengaju sanggahan
      const message = action === "diterima" 
        ? `✅ Sanggahan Anda telah diterima. Status bansos target akan diubah.`
        : action === "ditolak"
        ? `❌ Sanggahan Anda ditolak. Alasan: ${reason || "Tidak memenuhi kriteria"}`
        : `⏳ Sanggahan Anda sedang diproses.`;

      addNotification(sanggahanItem.pengaju_nik, message);

      // Refresh data sanggahan
      await refresh();
      
      // Trigger refresh untuk halaman KelolaBansos jika ada
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('bansosStatusUpdated'));
      }, 1000);
      
      setShowResponseDialog(false);
      setSelectedSanggahan(null);
      setAdminResponse("");
      setPendingAction(null);
    } catch (error) {
      console.error('Error executing action:', error);
    }
  }

  function handleSubmitResponse() {
    if (!selectedSanggahan || !pendingAction) return;
    executeAction(selectedSanggahan, pendingAction, adminResponse);
  }

  function handleDeleteClick(id: string) {
    setSanggahanToDelete(id);
    setShowDeleteDialog(true);
  }

  function handleConfirmDelete() {
    if (!sanggahanToDelete) return;
    
    adminDeleteSanggahan(sanggahanToDelete);
    refresh();
    setShowDeleteDialog(false);
    setSanggahanToDelete(null);
    
    // Tampilkan notifikasi sukses
    alert("✅ Sanggahan berhasil dihapus!");
  }

  function getStatusBadge(status?: string) {
    switch (status) {
      case "diterima":
        return <Badge variant="default" className="bg-green-600">Diterima</Badge>;
      case "ditolak":
        return <Badge variant="destructive">Ditolak</Badge>;
      case "diproses":
        return <Badge variant="secondary">Diproses</Badge>;
      default:
        return <Badge variant="outline">Pending</Badge>;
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
          <CardTitle className="flex items-center gap-2">
            <span>⚠️</span> Kelola Sanggahan Warga
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sanggahan.length === 0 && (
              <div className="text-center py-8">
                <div className="text-4xl mb-2">📝</div>
                <p className="text-sm text-muted-foreground">
                  Belum ada sanggahan dari warga.
                </p>
              </div>
            )}
            
            {sanggahan.map((s) => (
              <div key={s.id} className="rounded-lg border p-4 bg-white shadow-sm">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        Sanggahan dari {wargaNames[s.pengaju_nik] || s.pengaju_nik}
                      </h3>
                      {getStatusBadge(s.status)}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                      <p>
                        <span className="font-medium">Target NIK:</span> ({wargaNames[s.target_nik] || 'Nama tidak tersedia'}) {s.target_nik}
                        {" "}
                        <span className="text-gray-500">
                          (
                          {s.pengaju_nik === s.target_nik
                            ? "Diri Sendiri"
                            : "Warga Lain"}
                          )
                        </span>
                      </p>
                      <p><span className="font-medium">Tanggal:</span> {new Date(s.created_at).toLocaleString()}</p>
                      {s.admin_action_at && (
                        <p><span className="font-medium">Ditangani:</span> {new Date(s.admin_action_at).toLocaleString()}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Alasan Sanggahan */}
                <div className="mb-4">
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded border">
                    <span className="font-medium">Alasan Sanggahan:</span> {s.alasan}
                  </p>
                </div>

                {/* Bukti Sanggahan */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Bukti Sanggahan</h4>
                  <Dialog>
                    <DialogTrigger asChild>
                      <div className="cursor-pointer group">
                        <img
                          src={s.bukti_data_url}
                          alt="Bukti sanggahan"
                          className="w-full h-32 object-contain rounded border hover:shadow-md transition-shadow"
                          onError={handleImageError}
                        />
                        <p className="text-xs text-muted-foreground mt-1 text-center">
                          📎 Bukti sanggahan (klik untuk melihat full size)
                        </p>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl">
                      <DialogHeader>
                        <DialogTitle>Bukti Sanggahan - {wargaNames[s.pengaju_nik] || s.pengaju_nik}</DialogTitle>
                      </DialogHeader>
                      <img
                        src={s.bukti_data_url}
                        alt="Bukti sanggahan"
                        className="w-full h-auto rounded"
                        onError={handleImageError}
                      />
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Admin Response */}
                {s.admin_response && (
                  <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
                    <p className="text-sm text-blue-700">
                      <span className="font-medium">Respons Admin:</span> {s.admin_response}
                    </p>
                  </div>
                )}

                {/* Tombol Aksi */}
                <div className="flex flex-wrap gap-2 pt-3 border-t">
                  {s.status !== "diterima" && s.status !== "ditolak" && (
                    <>
                      <Button 
                        size="sm" 
                        onClick={() => handleAction(s.id, "diterima")}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        ✅ Terima
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleAction(s.id, "ditolak")}
                      >
                        ❌ Tolak
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleAction(s.id, "diproses")}
                      >
                        ⏳ Proses
                      </Button>
                    </>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteClick(s.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    🗑️ Hapus
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Dialog untuk alasan penolakan */}
      <Dialog open={showResponseDialog} onOpenChange={setShowResponseDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Alasan {pendingAction === "ditolak" ? "Penolakan" : "Respons"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">
                {pendingAction === "ditolak" ? "Alasan penolakan sanggahan:" : "Respons admin:"}
              </label>
              <Input
                value={adminResponse}
                onChange={(e) => setAdminResponse(e.target.value)}
                placeholder="Masukkan alasan..."
                className="mt-1"
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => setShowResponseDialog(false)}
              >
                Batal
              </Button>
              <Button
                onClick={handleSubmitResponse}
                disabled={!adminResponse.trim()}
              >
                {pendingAction === "ditolak" ? "Tolak Sanggahan" : "Kirim Respons"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog konfirmasi hapus */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Konfirmasi Hapus Sanggahan</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Apakah Anda yakin ingin menghapus sanggahan ini? Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => setShowDeleteDialog(false)}
              >
                Batal
              </Button>
              <Button
                variant="destructive"
                onClick={handleConfirmDelete}
              >
                🗑️ Hapus Sanggahan
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
