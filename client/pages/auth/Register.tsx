import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { registerWarga } from "@/lib/auth";
import { FormEvent, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();
  const [nik, setNik] = useState("");
  const [kk, setKk] = useState("");
  const [rt, setRt] = useState("");
  const [rw, setRw] = useState("");
  const [wa, setWa] = useState("");
  const [nama, setNama] = useState("");
  const [alamat, setAlamat] = useState("");
  const [password, setPassword] = useState("");
  const [konfirmasi, setKonfirmasi] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (password !== konfirmasi) {
      setError("Konfirmasi password tidak sama");
      return;
    }
    const res = registerWarga({ nik, kk, rt, rw, wa, nama, alamat, password });
    if (res.ok) {
      setSuccess(
        "Pendaftaran berhasil. Tunggu verifikasi admin sebelum login.",
      );
      setNik("");
      setKk("");
      setRt("");
      setRw("");
      setWa("");
      setNama("");
      setAlamat("");
      setPassword("");
      setKonfirmasi("");
      setTimeout(() => nav("/auth/warga-login"), 800);
    } else {
      setError(res.error);
    }
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-md">
        <Card>
          <CardHeader>
            <CardTitle>Daftar Akun Warga</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="grid gap-3">
              <div>
                <label className="text-sm">NIK</label>
                <Input
                  required
                  value={nik}
                  onChange={(e) => setNik(e.target.value)}
                  placeholder="16 digit"
                  inputMode="numeric"
                  maxLength={16}
                />
              </div>
              <div>
                <label className="text-sm">No. KK</label>
                <Input
                  required
                  value={kk}
                  onChange={(e) => setKk(e.target.value)}
                  placeholder="16 digit"
                  inputMode="numeric"
                  maxLength={16}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm">RT</label>
                  <Input
                    required
                    value={rt}
                    onChange={(e) => setRt(e.target.value)}
                    placeholder="contoh: 003"
                    inputMode="numeric"
                    maxLength={4}
                  />
                </div>
                <div>
                  <label className="text-sm">RW</label>
                  <Input
                    required
                    value={rw}
                    onChange={(e) => setRw(e.target.value)}
                    placeholder="contoh: 001"
                    inputMode="numeric"
                    maxLength={4}
                  />
                </div>
              </div>
              <div>
                <label className="text-sm">No. WA</label>
                <Input
                  required
                  value={wa}
                  onChange={(e) => setWa(e.target.value)}
                  placeholder="contoh: 08xxxxxxxxxx atau 62xxxxxxxxx"
                  inputMode="tel"
                />
              </div>
              <div>
                <label className="text-sm">Nama Lengkap</label>
                <Input
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Nama lengkap sesuai KTP"
                />
              </div>
              <div>
                <label className="text-sm">Alamat</label>
                <Input
                  required
                  value={alamat}
                  onChange={(e) => setAlamat(e.target.value)}
                  placeholder="Alamat domisili"
                />
              </div>
              <div>
                <label className="text-sm">Password</label>
                <Input
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="minimal 6 karakter"
                />
              </div>
              <div>
                <label className="text-sm">Konfirmasi Password</label>
                <Input
                  required
                  value={konfirmasi}
                  onChange={(e) => setKonfirmasi(e.target.value)}
                  type="password"
                  placeholder="ulangi password"
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              {success && <p className="text-sm text-green-600">{success}</p>}
              <Button type="submit">Daftar</Button>
            </form>
            <p className="text-xs text-muted-foreground mt-3">
              Catatan: pendaftaran berbasis NIK dan hanya sekali. Jika admin
              menghapus akun, Anda bisa daftar kembali.
            </p>
            <div className="mt-4 flex justify-center">
              <Link to="/">
                <Button
                  size="sm"
                  className="bg-amber-500 text-white hover:bg-amber-500/90"
                >
                  ← Kembali ke Beranda
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
