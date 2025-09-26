import AppLayout from "@/components/layout/AppLayout";
import AppLayout from "@/components/layout/AppLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { listAllBansos } from "@/lib/data";
import {
  adminApproveBansos,
  adminDeleteBansos,
  adminRejectBansos,
} from "@/lib/admin-bansos";
import { addNotification } from "@/lib/notifications";
import { useMemo, useState } from "react";

export default function KelolaBansos() {
  const [refreshKey, setRefreshKey] = useState(0);
  const apps = useMemo(() => listAllBansos(), [refreshKey]);

  function refresh() {
    setRefreshKey((k) => k + 1);
  }

  function onApprove(id: string) {
    const app = adminApproveBansos(id);
    if (app) {
      addNotification(
        app.nik,
        `Pengajuan bansos (${app.kategori}) Anda diterima.`,
      );
      refresh();
    }
  }

  function onReject(id: string) {
    const reason = window.prompt("Alasan penolakan:") || "";
    if (!reason.trim()) return;
    const app = adminRejectBansos(id, reason.trim());
    if (app) {
      addNotification(
        app.nik,
        `Pengajuan bansos (${app.kategori}) Anda ditolak. Alasan: ${reason.trim()}`,
      );
      refresh();
    }
  }

  function onDelete(id: string) {
    if (!confirm("Hapus pengajuan ini?")) return;
    adminDeleteBansos(id);
    refresh();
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
          <CardTitle>Semua Pengajuan Bansos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {apps.length === 0 && (
              <p className="text-sm text-muted-foreground">
                Belum ada pengajuan.
              </p>
            )}
            {apps.map((a) => (
              <div key={a.id} className="rounded-lg border p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium">
                      {a.nama} · {a.nik}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Kategori: {a.kategori} ·{" "}
                      {new Date(a.createdAt).toLocaleString()}
                    </p>
                    {(a as any).rejectReason && a.status === "ditolak" && (
                      <p className="text-xs text-red-600 mt-1">
                        Alasan ditolak: {(a as any).rejectReason}
                      </p>
                    )}
                  </div>
                  <span className="text-xs rounded-full px-2 py-0.5 bg-emerald-100 text-emerald-700">
                    {a.status}
                  </span>
                </div>
                <p className="text-sm mt-2">{a.deskripsi}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                  <div>
                    <img
                      src={a.ktpDataUrl}
                      alt="KTP"
                      className="w-full h-24 object-cover rounded border"
                    />
                    <p className="text-xs text-muted-foreground mt-1">KTP</p>
                  </div>
                  <div>
                    <img
                      src={a.kkDataUrl}
                      alt="KK"
                      className="w-full h-24 object-cover rounded border"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Kartu Keluarga
                    </p>
                  </div>
                  {(a as any).selfieDataUrl && (
                    <div>
                      <img
                        src={(a as any).selfieDataUrl}
                        alt="Selfie KTP"
                        className="w-full h-24 object-cover rounded border"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Selfie dengan E-KTP
                      </p>
                    </div>
                  )}
                  <div>
                    <img
                      src={a.rumahDepanDataUrl}
                      alt="Depan"
                      className="w-full h-24 object-cover rounded border"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Rumah Tampak Depan
                    </p>
                  </div>
                  <div>
                    <img
                      src={a.rumahDalamDataUrl}
                      alt="Dalam"
                      className="w-full h-24 object-cover rounded border"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Rumah Tampak Dalam
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <Button size="sm" onClick={() => onApprove(a.id)}>
                    Terima
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => onReject(a.id)}
                  >
                    Tolak
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onDelete(a.id)}
                  >
                    Hapus
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
