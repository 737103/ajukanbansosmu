import AppLayout from "@/components/layout/AppLayout";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getSession } from "@/lib/auth";
import { createBansos, deleteBansos, listBansosByNik } from "@/lib/data";
import { FormEvent, useMemo, useState } from "react";

export default function AjukanBansos() {
  const nav = useNavigate();
  const session = getSession();
  const [kategori, setKategori] = useState<string>("");
  const [deskripsi, setDeskripsi] = useState("");
  const myNik = session?.role === "warga" ? session.id : null;
  const myName = useMemo(() => {
    // attempt to read name from local warga store
    try {
      const raw = localStorage.getItem("ubs_warga_users");
      if (!raw) return "";
      const list = JSON.parse(raw) as Array<{ nik: string; nama: string }>;
      return list.find((u) => u.nik === myNik)?.nama || "";
    } catch { return ""; }
  }, [myNik]);

  const [refreshKey, setRefreshKey] = useState(0);
  const apps = useMemo(() => (myNik ? listBansosByNik(myNik) : []), [myNik, refreshKey]);

  if (!session || session.role !== "warga") {
    return (
      <AppLayout>
        <div className="mx-auto max-w-md text-center">
          <p className="mb-4">Silakan login sebagai Warga terlebih dahulu.</p>
          <Link to="/auth/warga-login"><Button>Login Warga</Button></Link>
        </div>
      </AppLayout>
    );
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!kategori || !deskripsi.trim()) return;
    createBansos({ kategori, deskripsi, nik: myNik!, nama: myName || "Warga" });
    setKategori(""); setDeskripsi("");
    setRefreshKey((k) => k + 1);
  }

  function handleDelete(id: string) {
    deleteBansos(id, myNik!);
    setRefreshKey((k) => k + 1);
  }

  return (
    <AppLayout>
      <div className="mb-4">
        <Link to="/warga"><Button size="sm" className="bg-amber-500 text-white hover:bg-amber-500/90">← Kembali ke Dasbor</Button></Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Ajukan Bansos</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="grid gap-3">
              <div>
                <label className="text-sm">Kategori</label>
                <Select value={kategori} onValueChange={setKategori}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="Pilih kategori" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Sembako">Sembako</SelectItem>
                    <SelectItem value="PKH">PKH</SelectItem>
                    <SelectItem value="BLT">BLT</SelectItem>
                    <SelectItem value="Lainnya">Lainnya</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm">Deskripsi / Alasan</label>
                <textarea value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" rows={4} placeholder="Jelaskan kondisi dan kebutuhan." />
              </div>
              <Button type="submit">Kirim Pengajuan</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Pengajuan Saya</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {apps.length === 0 && <p className="text-sm text-muted-foreground">Belum ada pengajuan.</p>}
              {apps.map((a) => (
                <div key={a.id} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{a.kategori}</p>
                    <span className="text-xs rounded-full px-2 py-0.5 bg-emerald-100 text-emerald-700">{a.status}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{new Date(a.createdAt).toLocaleString()}</p>
                  <p className="text-sm mt-2">{a.deskripsi}</p>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(a.id)}>Hapus</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
