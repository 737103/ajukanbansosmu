import AppLayout from "@/components/layout/AppLayout";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getSession, getWargaByNik } from "@/lib/auth";
import { createBansos, deleteBansos, listBansosByNik } from "@/lib/data";
import { uploadBansosDocuments } from "@/lib/storage";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { useToast } from "@/hooks/use-toast";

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

export default function AjukanBansos() {
  const nav = useNavigate();
  const session = getSession();
  const { toast } = useToast();
  const [kategori, setKategori] = useState<string>("");
  const [deskripsi, setDeskripsi] = useState("");
  const [ktp, setKtp] = useState<string>("");
  const [kk, setKk] = useState<string>("");
  const [rumahDepan, setRumahDepan] = useState<string>("");
  const [rumahDalam, setRumahDalam] = useState<string>("");
  const [selfie, setSelfie] = useState<string>("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    null,
  );
  const [err, setErr] = useState<string | null>(null);
  
  // File objects for storage upload
  const [ktpFile, setKtpFile] = useState<File | null>(null);
  const [kkFile, setKkFile] = useState<File | null>(null);
  const [selfieFile, setSelfieFile] = useState<File | null>(null);
  const [rumahDepanFile, setRumahDepanFile] = useState<File | null>(null);
  const [rumahDalamFile, setRumahDalamFile] = useState<File | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        () =>
          setErr("Gagal mendapatkan lokasi. Aktifkan GPS dan izinkan lokasi."),
        { enableHighAccuracy: true, timeout: 10000 },
      );
    } else {
      setErr("Perangkat tidak mendukung geolokasi.");
    }
  }, []);

  const myNik = session?.role === "warga" ? session.id : null;
  const [myName, setMyName] = useState<string>("");
  
  useEffect(() => {
    async function loadWargaData() {
      if (!myNik) return;
      
      try {
        const wargaData = await getWargaByNik(myNik);
        if (wargaData) {
          setMyName(wargaData.nama);
        }
      } catch (error) {
        console.error('Error loading warga data:', error);
      }
    }
    
    loadWargaData();
  }, [myNik]);

  const [apps, setApps] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadBansos() {
      if (!myNik) {
        setIsLoading(false);
        return;
      }
      
      try {
        console.log('Loading bansos for NIK:', myNik);
        const data = await listBansosByNik(myNik);
        console.log('Loaded bansos data:', data);
        setApps(data);
      } catch (error) {
        console.error('Error loading bansos:', error);
        setApps([]);
      } finally {
        setIsLoading(false);
      }
    }
    
    loadBansos();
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

  async function handleFile(
    e: React.ChangeEvent<HTMLInputElement>,
    set: (v: string) => void,
    setFile: (f: File | null) => void,
  ) {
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
    set(dataUrl);
    setFile(f); // Simpan file object untuk upload ke storage
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    // Aturan: Hanya boleh mengajukan sekali, kecuali admin telah menghapus data
    if (apps.length > 0) {
      const hasDitolak = apps.some((a) => a.status === "ditolak");
      setErr(
        hasDitolak
          ? "Ajuan sebelumnya berstatus ditolak. Tunggu admin menghapus ajuan di Kelola Bansos sebelum mengajukan kembali."
          : "Anda sudah memiliki ajuan bansos. Tidak dapat mengajukan lagi."
      );
      toast({
        title: "⛔ Tidak dapat mengajukan",
        description: hasDitolak
          ? "Ajuan sebelumnya ditolak. Tunggu admin menghapus ajuan di Kelola Bansos sebelum mengajukan kembali."
          : "Anda sudah memiliki ajuan bansos yang tercatat.",
        duration: 6000,
      });
      return;
    }
    if (
      !kategori ||
      !deskripsi.trim() ||
      !coords ||
      !ktp ||
      !kk ||
      !selfie ||
      !rumahDepan ||
      !rumahDalam
    ) {
      setErr("Lengkapi semua field wajib.");
      return;
    }
    try {
      // Upload files to storage bucket
      if (!ktpFile || !kkFile || !selfieFile || !rumahDepanFile || !rumahDalamFile) {
        setErr("Semua file harus diupload.");
        return;
      }

      console.log('Uploading files to storage bucket...');
      const uploadResult = await uploadBansosDocuments({
        ktp: ktpFile,
        kk: kkFile,
        rumahDepan: rumahDepanFile,
        rumahDalam: rumahDalamFile,
        selfie: selfieFile
      });

      if (!uploadResult.success) {
        setErr(`Gagal upload file: ${uploadResult.error}`);
        return;
      }

      console.log('Files uploaded successfully:', uploadResult.urls);

      const result = await createBansos({
        kategori,
        deskripsi,
        nik: myNik!,
        nama: myName || "Warga",
        ktp_data_url: uploadResult.urls!.ktp_data_url,
        kk_data_url: uploadResult.urls!.kk_data_url,
        rumah_depan_data_url: uploadResult.urls!.rumah_depan_data_url,
        rumah_dalam_data_url: uploadResult.urls!.rumah_dalam_data_url,
        selfie_data_url: uploadResult.urls!.selfie_data_url,
        location: coords,
      });
      
      if (result) {
        // Tampilkan toast sukses
        toast({
          title: "✅ Ajuan anda berhasil terkirim",
          description: "Silahkan tunggu validasi admin.",
          duration: 5000,
        });
        
        // Reset form
        setKategori("");
        setDeskripsi("");
        setKtp("");
        setKk("");
        setSelfie("");
        setRumahDepan("");
        setRumahDalam("");
        
        // Reload data
        console.log('Reloading bansos data after create...');
        const data = await listBansosByNik(myNik!);
        console.log('Reloaded bansos data:', data);
        setApps(data);
      } else {
        toast({
          title: "❌ Gagal mengirim ajuan",
          description: "Terjadi kesalahan saat menyimpan data. Silakan coba lagi.",
          duration: 5000,
        });
      }
    } catch (error) {
      console.error('Error creating bansos:', error);
      toast({
        title: "❌ Gagal mengirim ajuan",
        description: "Terjadi kesalahan saat menyimpan data. Silakan coba lagi.",
        duration: 5000,
      });
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteBansos(id, myNik!);
      // Reload data
      const data = await listBansosByNik(myNik!);
      setApps(data);
    } catch (error) {
      console.error('Error deleting bansos:', error);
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
            <CardTitle>Ajukan Bansos</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="grid gap-3">
              {err && <p className="text-sm text-destructive">{err}</p>}
              <div>
                <label className="text-sm">Kategori</label>
                <Select value={kategori} onValueChange={setKategori}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PKH">PKH</SelectItem>
                    <SelectItem value="BNPT">BNPT</SelectItem>
                    <SelectItem value="PBI/Non bansos">
                      PBI/Non bansos
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm">Deskripsi / Alasan</label>
                <textarea
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  rows={4}
                  placeholder="Jelaskan kondisi dan kebutuhan."
                />
              </div>
              <div>
                <label className="text-sm">
                  Upload Foto KTP (JPG/PNG/WebP, maks 5MB)
                </label>
                <Input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={(e) => handleFile(e, setKtp, setKtpFile)}
                />
                {ktp && (
                  <p className="text-xs text-muted-foreground mt-1">
                    File terunggah.
                  </p>
                )}
              </div>
              <div>
                <label className="text-sm">
                  Upload Foto Kartu Keluarga (JPG/PNG/WebP, maks 5MB)
                </label>
                <Input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={(e) => handleFile(e, setKk, setKkFile)}
                />
                {kk && (
                  <p className="text-xs text-muted-foreground mt-1">
                    File terunggah.
                  </p>
                )}
              </div>
              <div>
                <label className="text-sm">
                  Selfi dengan E-KTP (JPG/PNG/WebP, maks 5MB)
                </label>
                <Input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={(e) => handleFile(e, setSelfie, setSelfieFile)}
                />
                {selfie && (
                  <p className="text-xs text-muted-foreground mt-1">
                    File terunggah.
                  </p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm">Titik Lokasi Rumah (Lat)</label>
                  <Input
                    value={coords ? coords.lat.toFixed(6) : ""}
                    readOnly
                    placeholder="menunggu GPS..."
                  />
                </div>
                <div>
                  <label className="text-sm">Titik Lokasi Rumah (Lng)</label>
                  <Input
                    value={coords ? coords.lng.toFixed(6) : ""}
                    readOnly
                    placeholder="menunggu GPS..."
                  />
                </div>
              </div>
              <div>
                <label className="text-sm">
                  Upload Foto Rumah Tampak Depan (JPG/PNG/WebP, maks 5MB)
                </label>
                <Input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={(e) => handleFile(e, setRumahDepan, setRumahDepanFile)}
                />
                {rumahDepan && (
                  <p className="text-xs text-muted-foreground mt-1">
                    File terunggah.
                  </p>
                )}
              </div>
              <div>
                <label className="text-sm">
                  Upload Foto Rumah Tampak Dalam (JPG/PNG/WebP, maks 5MB)
                </label>
                <Input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={(e) => handleFile(e, setRumahDalam, setRumahDalamFile)}
                />
                {rumahDalam && (
                  <p className="text-xs text-muted-foreground mt-1">
                    File terunggah.
                  </p>
                )}
              </div>
              <Button type="submit">Kirim Pengajuan</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pengajuan Saya</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {apps.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  Belum ada pengajuan.
                </p>
              )}
              {apps.map((a) => (
                <div key={a.id} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{a.kategori}</p>
                    <span className={`text-xs rounded-full px-2 py-0.5 ${
                      a.status === "diterima" ? "bg-green-100 text-green-700" :
                      a.status === "ditolak" ? "bg-red-100 text-red-700" :
                      a.status === "diproses" ? "bg-yellow-100 text-yellow-700" :
                      "bg-gray-100 text-gray-700"
                    }`}>
                      {a.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(a.created_at).toLocaleString()}
                  </p>
                  <p className="text-sm mt-2">{a.deskripsi}</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mt-3">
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
                          <DialogTitle>KTP</DialogTitle>
                        </DialogHeader>
                        <img
                          src={a.ktp_data_url}
                          alt="KTP"
                          className="w-full h-auto rounded"
                          onError={handleImageError}
                        />
                      </DialogContent>
                    </Dialog>

                    <Dialog>
                      <DialogTrigger asChild>
                        <div className="cursor-pointer group">
                          <img
                            src={a.kk_data_url}
                            alt="KK"
                            className="w-full h-32 object-contain rounded border hover:shadow-md transition-shadow"
                            onError={handleImageError}
                          />
                          <p className="text-xs text-muted-foreground mt-1 text-center">
                            Kartu Keluarga
                          </p>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>Kartu Keluarga</DialogTitle>
                        </DialogHeader>
                        <img
                          src={a.kk_data_url}
                          alt="KK"
                          className="w-full h-auto rounded"
                          onError={handleImageError}
                        />
                      </DialogContent>
                    </Dialog>

                    <Dialog>
                      <DialogTrigger asChild>
                        <div className="cursor-pointer group">
                          <img
                            src={a.selfie_data_url}
                            alt="Selfie KTP"
                            className="w-full h-32 object-contain rounded border hover:shadow-md transition-shadow"
                            onError={handleImageError}
                          />
                          <p className="text-xs text-muted-foreground mt-1 text-center">
                            Selfie dengan E-KTP
                          </p>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>Selfie dengan E-KTP</DialogTitle>
                        </DialogHeader>
                        <img
                          src={a.selfie_data_url}
                          alt="Selfie KTP"
                          className="w-full h-auto rounded"
                          onError={handleImageError}
                        />
                      </DialogContent>
                    </Dialog>

                    <Dialog>
                      <DialogTrigger asChild>
                        <div className="cursor-pointer group">
                          <img
                            src={a.rumah_depan_data_url}
                            alt="Depan"
                            className="w-full h-32 object-contain rounded border hover:shadow-md transition-shadow"
                            onError={handleImageError}
                          />
                          <p className="text-xs text-muted-foreground mt-1 text-center">
                            Rumah Tampak Depan
                          </p>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>Rumah Tampak Depan</DialogTitle>
                        </DialogHeader>
                        <img
                          src={a.rumah_depan_data_url}
                          alt="Depan"
                          className="w-full h-auto rounded"
                          onError={handleImageError}
                        />
                      </DialogContent>
                    </Dialog>

                    <Dialog>
                      <DialogTrigger asChild>
                        <div className="cursor-pointer group">
                          <img
                            src={a.rumah_dalam_data_url}
                            alt="Dalam"
                            className="w-full h-32 object-contain rounded border hover:shadow-md transition-shadow"
                            onError={handleImageError}
                          />
                          <p className="text-xs text-muted-foreground mt-1 text-center">
                            Rumah Tampak Dalam
                          </p>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>Rumah Tampak Dalam</DialogTitle>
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
                  <p className="text-xs text-muted-foreground mt-2">
                    Lokasi: {a.location.lat.toFixed(6)},{" "}
                    {a.location.lng.toFixed(6)}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(a.id)}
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
