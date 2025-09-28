import AppLayout from "@/components/layout/AppLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
  listBansosByNik,
} from "@/lib/data";
import { uploadSanggahanDocument } from "@/lib/storage";
import { FormEvent, useEffect, useState } from "react";

function readAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(String(fr.result));
    fr.onerror = reject;
    fr.readAsDataURL(file);
  });
}

function handleImageError(e: React.SyntheticEvent<HTMLImageElement, Event>) {
  e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2Y3ZjdmNyIvPjx0ZXh0IHg9IjUwIiB5PSI1MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+SW1hZ2UgRXJyb3I8L3RleHQ+PC9zdmc+';
}

export default function Sanggahan() {
  const session = getSession();
  const myNik = session?.role === "warga" ? session.id : null;
  const [mode, setMode] = useState<"self" | "other">("self");
  const [targetNik, setTargetNik] = useState("");
  const [alasan, setAlasan] = useState("");
  const [bukti, setBukti] = useState<string>("");
  const [buktiFile, setBuktiFile] = useState<File | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [items, setItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadSanggahan() {
      if (!myNik) {
        setIsLoading(false);
        return;
      }
      
      try {
        const data = await listSanggahanByPengaju(myNik);
        setItems(data);
      } catch (error) {
        console.error('Error loading sanggahan:', error);
        setItems([]);
      } finally {
        setIsLoading(false);
      }
    }
    
    loadSanggahan();
  }, [myNik]);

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
    const validType = ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(f.type);
    const maxSize = 5 * 1024 * 1024; // 5MB untuk storage
    if (!validType) {
      setErr("Hanya menerima JPG/JPEG/PNG/WebP");
      return;
    }
    if (f.size > maxSize) {
      setErr("Ukuran file maksimal 5MB");
      return;
    }
    setErr(null);
    const dataUrl = await readAsDataURL(f);
    setBukti(dataUrl);
    setBuktiFile(f); // Simpan file object untuk upload ke storage
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    
    try {
      // Blokir pengajuan sanggahan jika ajuan bansos milik warga berstatus ditolak
      if (myNik) {
        const myBansos = await listBansosByNik(myNik);
        if (myBansos.some(b => b.status === "ditolak")) {
          setErr(
            "⛔ Tidak dapat membuat sanggahan. Ajuan bansos Anda berstatus ditolak. Tunggu hingga admin menghapus ajuan di menu Kelola Bansos."
          );
          return;
        }
      }
      
      const tgt = mode === "self" ? myNik! : targetNik.trim();
      
      // Validasi NIK untuk sanggahan warga lain
      if (mode === "other") {
        if (!/^\d{16}$/.test(tgt)) {
          setErr("❌ NIK harus 16 digit angka");
          return;
        }
        
        const allWarga = await listAllWarga();
        const warga = allWarga.find(u => u.nik === tgt);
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
      
      if (!bukti || !buktiFile) {
        setErr("❌ Bukti sanggahan harus diunggah");
        return;
      }
      
      setErr(null);
      
      // Upload file ke storage bucket
      console.log('Uploading sanggahan document to storage...');
      const uploadResult = await uploadSanggahanDocument(buktiFile);
      
      if (!uploadResult.success) {
        setErr(`Gagal upload file: ${uploadResult.error}`);
        return;
      }
      
      console.log('Sanggahan document uploaded successfully:', uploadResult.url);
      
      await createSanggahan({
        pengaju_nik: myNik!,
        target_nik: tgt,
        alasan,
        bukti_data_url: uploadResult.url!,
      });
      
      // Reset form
      setTargetNik("");
      setAlasan("");
      setBukti("");
      
      // Reload data
      const data = await listSanggahanByPengaju(myNik!);
      setItems(data);
      
      // Success feedback
      alert("✅ Sanggahan berhasil dikirim!");
    } catch (error) {
      console.error('Error creating sanggahan:', error);
      setErr("❌ Gagal mengirim sanggahan. Silakan coba lagi.");
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteSanggahan(id, myNik!);
      // Reload data
      const data = await listSanggahanByPengaju(myNik!);
      setItems(data);
    } catch (error) {
      console.error('Error deleting sanggahan:', error);
    }
  }

  function getStatusBadge(status?: string) {
    switch (status) {
      case "diterima":
        return <Badge variant="default" className="bg-green-600">✅ Diterima</Badge>;
      case "ditolak":
        return <Badge variant="destructive">❌ Ditolak</Badge>;
      case "diproses":
        return <Badge variant="secondary">⏳ Diproses</Badge>;
      default:
        return <Badge variant="outline">📝 Pending</Badge>;
    }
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
                  Format: JPG/PNG/WebP, Ukuran maksimal: 5MB
                </p>
                <Input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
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
              {isLoading ? (
                <p className="text-sm text-muted-foreground">
                  Memuat data sanggahan...
                </p>
              ) : items.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Belum ada sanggahan.
                </p>
              ) : (
                items.map((s) => (
                <div key={s.id} className={`rounded-lg border p-4 ${
                  s.status === "diterima" ? "bg-green-50 border-green-200" :
                  s.status === "ditolak" ? "bg-red-50 border-red-200" :
                  s.status === "diproses" ? "bg-yellow-50 border-yellow-200" :
                  "bg-gray-50 border-gray-200"
                }`}>
                  {/* Header dengan status */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-medium text-gray-900">
                          Target NIK: {s.target_nik}
                        </h3>
                        {getStatusBadge(s.status)}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                        <p><span className="font-medium">Tanggal Sanggahan:</span> {new Date(s.created_at).toLocaleString()}</p>
                        {s.admin_action_at && (
                          <p><span className="font-medium">Ditangani Admin:</span> {new Date(s.admin_action_at).toLocaleString()}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Alasan Sanggahan */}
                  <div className="mb-3">
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Alasan Sanggahan:</span> {s.alasan}
                    </p>
                  </div>

                  {/* Respons Admin */}
                  {s.admin_response && (
                    <div className={`mb-3 p-3 rounded border ${
                      s.status === "diterima" ? "bg-green-100 border-green-300" :
                      s.status === "ditolak" ? "bg-red-100 border-red-300" :
                      "bg-blue-100 border-blue-300"
                    }`}>
                      <p className={`text-sm ${
                        s.status === "diterima" ? "text-green-800" :
                        s.status === "ditolak" ? "text-red-800" :
                        "text-blue-800"
                      }`}>
                        <span className="font-medium">Respons Admin:</span> {s.admin_response}
                      </p>
                    </div>
                  )}

                  {/* Bukti Sanggahan */}
                  {s.bukti_data_url && (
                    <div className="mb-3">
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Bukti Sanggahan</h4>
                      <Dialog>
                        <DialogTrigger asChild>
                          <div className="cursor-pointer group">
                            <img
                              src={s.bukti_data_url}
                              alt="Bukti"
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
                            <DialogTitle>Bukti Sanggahan - Target: {s.target_nik}</DialogTitle>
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
                  )}

                  {/* Tombol Aksi */}
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-200">
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(s.id)}
                      disabled={s.status === "diterima" || s.status === "diproses"}
                    >
                      🗑️ Hapus
                    </Button>
                    {s.status === "diterima" && (
                      <span className="text-xs text-green-600 flex items-center">
                        ✅ Sanggahan telah diterima admin
                      </span>
                    )}
                    {s.status === "ditolak" && (
                      <span className="text-xs text-red-600 flex items-center">
                        ❌ Sanggahan ditolak admin
                      </span>
                    )}
                    {s.status === "diproses" && (
                      <span className="text-xs text-yellow-600 flex items-center">
                        ⏳ Sanggahan sedang diproses admin
                      </span>
                    )}
                    {!s.status && (
                      <span className="text-xs text-gray-600 flex items-center">
                        📝 Menunggu review admin
                      </span>
                    )}
                  </div>
                </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
