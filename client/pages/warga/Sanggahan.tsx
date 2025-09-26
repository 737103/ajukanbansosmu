import AppLayout from "@/components/layout/AppLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getSession, listAllWarga } from "@/lib/auth";
import {
  createSanggahan,
  deleteSanggahan,
  listSanggahanByPengaju,
} from "@/lib/data";
import { FormEvent, useMemo, useState } from "react";

function readAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(String(fr.result));
    fr.onerror = reject;
    fr.readAsDataURL(file);
  });
}

export default function Sanggahan() {
  const session = getSession();
  const myNik = session?.role === "warga" ? session.id : null;
  const [mode, setMode] = useState<"self" | "other">("self");
  const [targetNik, setTargetNik] = useState("");
  const [alasan, setAlasan] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [bukti, setBukti] = useState<string>("");
  const [err, setErr] = useState<string | null>(null);

  const items = useMemo(
    () => (myNik ? listSanggahanByPengaju(myNik) : []),
    [myNik, refreshKey],
  );

  if (!session || session.role !== "warga") {
    return (
      <AppLayout>
        <div className="mx-auto max-w-md text-center">
          <p className="mb-4">Silakan login sebagai Warga terlebih dahulu.</p>
          <Link to="/auth/warga-login">
            <Button>Login Warga</Button>
          </Link>
        </div>
      </AppLayout>
    );
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const validType = ["image/jpeg", "image/jpg"].includes(f.type);
    const maxSize = 500 * 1024;
    if (!validType) {
      setErr("Hanya menerima JPG/JPEG");
      return;
    }
    if (f.size > maxSize) {
      setErr("Ukuran file maksimal 500KB");
      return;
    }
    setErr(null);
    const dataUrl = await readAsDataURL(f);
    setBukti(dataUrl);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const tgt = mode === "self" ? myNik! : targetNik.trim();
    
    // Validasi NIK untuk sanggahan warga lain
    if (mode === "other") {
      if (!/^\d{16}$/.test(tgt)) {
        setErr("❌ NIK harus 16 digit angka");
        return;
      }
      
      const warga = listAllWarga().find(u => u.nik === tgt);
      if (!warga) {
        setErr("❌ NIK tidak ditemukan dalam sistem. Pastikan warga sudah terdaftar.");
        return;
      }
      
      if (warga.status !== "approved") {
        setErr(`❌ Warga dengan NIK ${tgt} belum diverifikasi oleh admin. Status: ${warga.status}`);
        return;
      }
    }
    
    // Validasi field wajib
    if (!alasan.trim()) {
      setErr("❌ Alasan sanggahan harus diisi");
      return;
    }
    
    if (!bukti) {
      setErr("❌ Bukti sanggahan harus diunggah");
      return;
    }
    
    setErr(null);
    
    try {
      createSanggahan({
        pengajuNik: myNik!,
        targetNik: tgt,
        alasan,
        buktiDataUrl: bukti,
      });
      
      // Reset form
      setTargetNik("");
      setAlasan("");
      setBukti("");
      setRefreshKey((k) => k + 1);
      
      // Success feedback
      alert("✅ Sanggahan berhasil dikirim!");
    } catch (error) {
      setErr("❌ Gagal mengirim sanggahan. Silakan coba lagi.");
    }
  }

  function handleDelete(id: string) {
    deleteSanggahan(id, myNik!);
    setRefreshKey((k) => k + 1);
  }

  return (
    <AppLayout>
      <div className="mb-4">
        <Link to="/warga">
          <Button
            size="sm"
            className="bg-amber-500 text-white hover:bg-amber-500/90"
          >
            ← Kembali ke Dasbor
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Buat Sanggahan</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="grid gap-3">
              {err && <p className="text-sm text-destructive">{err}</p>}
              <div className="flex gap-3 text-sm">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="mode"
                    value="self"
                    checked={mode === "self"}
                    onChange={() => setMode("self")}
                  />
                  Diri sendiri
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="mode"
                    value="other"
                    checked={mode === "other"}
                    onChange={() => setMode("other")}
                  />
                  Warga lain
                </label>
              </div>
              {mode === "other" && (
                <div>
                  <label className="text-sm">NIK Warga Lain</label>
                  <Input
                    value={targetNik}
                    onChange={(e) => setTargetNik(e.target.value)}
                    placeholder="16 digit"
                    inputMode="numeric"
                    maxLength={16}
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    ⚠️ Sanggahan hanya dapat dilakukan kepada warga yang sudah terdaftar dan diverifikasi oleh admin
                  </p>
                </div>
              )}
              <div>
                <label className="text-sm">Alasan</label>
                <textarea
                  value={alasan}
                  onChange={(e) => setAlasan(e.target.value)}
                  required
                  className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  rows={4}
                  placeholder="Jelaskan alasan sanggahan."
                />
              </div>
              <div>
                <label className="text-sm font-medium">
                  Upload Bukti <span className="text-red-500">*</span>
                </label>
                <p className="text-xs text-muted-foreground mb-2">
                  Format: JPG/JPEG, Ukuran maksimal: 500KB
                </p>
                <Input
                  type="file"
                  accept="image/jpeg,image/jpg"
                  onChange={handleFile}
                  required
                  className="cursor-pointer"
                />
                {bukti && (
                  <div className="mt-2">
                    <p className="text-xs text-green-600 mb-2">
                      ✅ Bukti berhasil diunggah
                    </p>
                    <img
                      src={bukti}
                      alt="Preview bukti"
                      className="w-32 h-24 object-cover rounded border"
                    />
                  </div>
                )}
              </div>
              <Button type="submit">Kirim Sanggahan</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sanggahan Saya</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {items.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  Belum ada sanggahan.
                </p>
              )}
              {items.map((s) => (
                <div key={s.id} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">Target NIK: {s.targetNik}</p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(s.createdAt).toLocaleString()}
                  </p>
                  <p className="text-sm mt-2">{s.alasan}</p>
                  {s.buktiDataUrl && (
                    <div className="mt-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <div className="cursor-pointer group">
                            <img
                              src={s.buktiDataUrl}
                              alt="Bukti"
                              className="w-full h-32 object-contain rounded border hover:shadow-md transition-shadow"
                            />
                            <p className="text-xs text-muted-foreground mt-1 text-center">
                              📎 Bukti sanggahan (klik untuk melihat full size)
                            </p>
                          </div>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl">
                          <DialogHeader>
                            <DialogTitle>Bukti Sanggahan</DialogTitle>
                          </DialogHeader>
                          <img
                            src={s.buktiDataUrl}
                            alt="Bukti sanggahan"
                            className="w-full h-auto rounded"
                          />
                        </DialogContent>
                      </Dialog>
                    </div>
                  )}
                  <div className="mt-3 flex gap-2">
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(s.id)}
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
    </AppLayout>
  );
}
