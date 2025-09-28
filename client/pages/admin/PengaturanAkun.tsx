import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { updateAdminCredentials, listApprovedWarga, adminResetPassword } from "@/lib/auth";
import { FormEvent, useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function PengaturanAkun() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [saved, setSaved] = useState<string | null>(null);
  const [searchNik, setSearchNik] = useState("");
  const [resetMessage, setResetMessage] = useState<string | null>(null);
  const [approvedWarga, setApprovedWarga] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const filteredWarga = approvedWarga.filter(w => {
    if (!searchNik.trim()) return true;
    return w.nik.includes(searchNik) || 
           w.nama.toLowerCase().includes(searchNik.toLowerCase());
  });

  useEffect(() => {
    async function loadApprovedWarga() {
      try {
        const data = await listApprovedWarga();
        setApprovedWarga(data);
      } catch (error) {
        console.error('Error loading approved warga:', error);
        setApprovedWarga([]);
      } finally {
        setIsLoading(false);
      }
    }
    loadApprovedWarga();
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      await updateAdminCredentials({
        username: username || undefined,
        password: password || undefined,
      });
      setSaved("Perubahan tersimpan");
      setTimeout(() => setSaved(null), 2000);
      setUsername("");
      setPassword("");
    } catch (error) {
      console.error('Error updating admin credentials:', error);
      setSaved("Gagal menyimpan perubahan");
      setTimeout(() => setSaved(null), 2000);
    }
  }

  async function handleResetPassword(nik: string, nama: string) {
    try {
      const newPassword = await adminResetPassword(nik);
      if (newPassword) {
        setResetMessage(`Password untuk ${nama} (${nik}) telah direset ke: ${newPassword}`);
        setTimeout(() => setResetMessage(null), 5000);
      } else {
        setResetMessage("Gagal mereset password. Warga tidak ditemukan.");
        setTimeout(() => setResetMessage(null), 3000);
      }
    } catch (error) {
      console.error('Error resetting password:', error);
      setResetMessage("Gagal mereset password. Terjadi kesalahan.");
      setTimeout(() => setResetMessage(null), 3000);
    }
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-6xl">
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

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Pengaturan Admin */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>⚙️</span> Pengaturan Akun Admin
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={onSubmit} className="grid gap-3">
                <div>
                  <label className="text-sm font-medium">Username Baru</label>
                  <Input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="opsional"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Password Baru</label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="opsional"
                  />
                </div>
                {saved && <p className="text-sm text-green-600">{saved}</p>}
                <Button type="submit">Simpan</Button>
              </form>
            </CardContent>
          </Card>

          {/* Reset Password Warga */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>🔑</span> Reset Password Warga
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Cari Warga (NIK atau Nama)</label>
                  <Input
                    value={searchNik}
                    onChange={(e) => setSearchNik(e.target.value)}
                    placeholder="Masukkan NIK atau nama warga..."
                    className="mt-1"
                  />
                </div>

                {resetMessage && (
                  <div className={`p-3 rounded-md text-sm ${
                    resetMessage.includes("Gagal") 
                      ? "bg-red-50 text-red-700 border border-red-200" 
                      : "bg-green-50 text-green-700 border border-green-200"
                  }`}>
                    {resetMessage}
                  </div>
                )}

                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {isLoading ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      Memuat data warga...
                    </p>
                  ) : filteredWarga.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      {searchNik ? "Tidak ada warga yang cocok dengan pencarian" : "Tidak ada warga yang sudah diverifikasi"}
                    </p>
                  ) : (
                    filteredWarga.map((warga) => (
                      <div
                        key={warga.nik}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium text-sm">{warga.nama}</p>
                            <Badge variant="secondary" className="text-xs">
                              {warga.nik}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {warga.alamat} • RT {warga.rt}/RW {warga.rw}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleResetPassword(warga.nik, warga.nama)}
                          className="ml-2"
                        >
                          Reset Password
                        </Button>
                      </div>
                    ))
                  )}
                </div>

                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                  <p className="text-sm text-blue-700">
                    <span className="font-medium">ℹ️ Info:</span> Password akan direset ke <strong>123456</strong> untuk semua warga yang dipilih.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
