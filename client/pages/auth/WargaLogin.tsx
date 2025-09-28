import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { loginWarga } from "@/lib/auth";
import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function WargaLogin() {
  const nav = useNavigate();
  const [nik, setNik] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    
    try {
      const res = await loginWarga(nik, password);
      if (res.ok) {
        nav("/warga");
      } else {
        setError(res.error);
      }
    } catch (error) {
      console.error('Login error:', error);
      setError("Terjadi kesalahan saat login. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-md">
        <Card>
          <CardHeader>
            <CardTitle>Login Warga (NIK)</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="grid gap-3">
              <div>
                <label className="text-sm">NIK</label>
                <Input value={nik} onChange={(e) => setNik(e.target.value)} placeholder="contoh: 7371XXXXXXXXXX" inputMode="numeric" />
              </div>
              <div>
                <label className="text-sm">Password</label>
                <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="••••••" />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Memproses..." : "Masuk"}
              </Button>
            </form>
            <p className="text-sm mt-3">Belum punya akun? <Link to="/auth/register" className="text-primary underline">Daftar Akun</Link></p>
            <div className="mt-4 flex justify-center">
              <Link to="/"><Button size="sm" className="bg-amber-500 text-white hover:bg-amber-500/90">← Kembali ke Beranda</Button></Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
