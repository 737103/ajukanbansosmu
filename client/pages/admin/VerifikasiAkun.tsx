import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  adminAcceptWarga,
  adminDeleteWarga,
  adminResetPassword,
  listAllWarga,
  listPendingWarga,
} from "@/lib/auth";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function VerifikasiAkun() {
  const [pending, setPending] = useState(listPendingWarga());
  const [all, setAll] = useState(listAllWarga());
  const [tempMsg, setTempMsg] = useState<string | null>(null);

  function refresh() {
    setPending(listPendingWarga());
    setAll(listAllWarga());
  }

  useEffect(() => {
    refresh();
  }, []);

  function handleAccept(nik: string) {
    adminAcceptWarga(nik);
    refresh();
  }
  function handleDelete(nik: string) {
    adminDeleteWarga(nik);
    refresh();
  }
  function handleReset(nik: string) {
    const temp = adminResetPassword(nik);
    if (temp) {
      setTempMsg(`Password sementara untuk NIK ${nik}: ${temp}`);
      setTimeout(() => setTempMsg(null), 4000);
      refresh();
    }
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-bold mb-4">Verifikasi Akun Warga</h1>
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
        {tempMsg && (
          <div className="mb-4 rounded-md border bg-amber-50 p-3 text-sm">
            {tempMsg}
          </div>
        )}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Menunggu Verifikasi</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pending.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    Tidak ada pengajuan baru.
                  </p>
                )}
                {pending.map((u) => (
                  <div
                    key={u.nik}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div>
                      <p className="font-medium">{u.nama}</p>
                      <p className="text-xs text-muted-foreground">
                        NIK: {u.nik} · KK: {u.kk} · RT/RW: {u.rt}/{u.rw} · WA:{" "}
                        {u.wa}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Alamat: {u.alamat}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => handleAccept(u.nik)} size="sm">
                        Terima
                      </Button>
                      <Button
                        onClick={() => handleDelete(u.nik)}
                        variant="destructive"
                        size="sm"
                      >
                        Hapus
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Semua Akun</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {all.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    Belum ada akun warga.
                  </p>
                )}
                {all.map((u) => (
                  <div
                    key={u.nik}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div>
                      <p className="font-medium">
                        {u.nama}{" "}
                        {u.status === "pending" && (
                          <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                            pending
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        NIK: {u.nik} · KK: {u.kk} · RT/RW: {u.rt}/{u.rw} · WA:{" "}
                        {u.wa}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Alamat: {u.alamat}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleReset(u.nik)}
                        variant="outline"
                        size="sm"
                      >
                        Reset Password
                      </Button>
                      <Button
                        onClick={() => handleDelete(u.nik)}
                        variant="destructive"
                        size="sm"
                      >
                        Hapus
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
