import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
  const [searchTerm, setSearchTerm] = useState("");
  const [allWarga, setAllWarga] = useState<any[]>([]);
  const [tempMsg, setTempMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const pending = allWarga.filter(w => w.status === "pending");
  const all = allWarga;
  
  // Filter berdasarkan pencarian
  const filteredPending = pending.filter(w => 
    !searchTerm.trim() || 
    w.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.nik.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const filteredAll = all.filter(w => 
    !searchTerm.trim() || 
    w.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.nik.toLowerCase().includes(searchTerm.toLowerCase())
  );

  async function refresh() {
    setIsLoading(true);
    try {
      const data = await listAllWarga();
      setAllWarga(data);
    } catch (error) {
      console.error('Error loading warga data:', error);
      setAllWarga([]);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function handleAccept(nik: string) {
    try {
      await adminAcceptWarga(nik);
      await refresh();
    } catch (error) {
      console.error('Error accepting warga:', error);
    }
  }
  
  async function handleDelete(nik: string) {
    try {
      await adminDeleteWarga(nik);
      await refresh();
    } catch (error) {
      console.error('Error deleting warga:', error);
    }
  }
  
  async function handleReset(nik: string) {
    try {
      const temp = await adminResetPassword(nik);
      if (temp) {
        setTempMsg(`Password sementara untuk NIK ${nik}: ${temp}`);
        setTimeout(() => setTempMsg(null), 4000);
        await refresh();
      }
    } catch (error) {
      console.error('Error resetting password:', error);
    }
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <h1 className="text-2xl font-bold">Verifikasi Akun Warga</h1>
          <div className="w-full sm:w-80">
            <Input
              placeholder="Cari berdasarkan Nama atau NIK..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
        </div>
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
        {searchTerm && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
            <p className="text-sm text-blue-700">
              Menampilkan {filteredPending.length} akun pending dan {filteredAll.length} total akun dari pencarian "{searchTerm}"
            </p>
          </div>
        )}
        {tempMsg && (
          <div className="mb-4 rounded-md border bg-amber-50 p-3 text-sm">
            {tempMsg}
          </div>
        )}
        
        {isLoading ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">Memuat data warga...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Menunggu Verifikasi</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredPending.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    {searchTerm ? `Tidak ditemukan akun pending yang sesuai dengan "${searchTerm}".` : "Tidak ada pengajuan baru."}
                  </p>
                )}
                {filteredPending.map((u) => (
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
                {filteredAll.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    {searchTerm ? `Tidak ditemukan akun yang sesuai dengan "${searchTerm}".` : "Belum ada akun warga."}
                  </p>
                )}
                {filteredAll.map((u) => (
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
        )}
      </div>
    </AppLayout>
  );
}
