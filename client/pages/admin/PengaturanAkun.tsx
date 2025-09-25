import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { updateAdminCredentials } from "@/lib/auth";
import { FormEvent, useState } from "react";

import { Link } from "react-router-dom";

export default function PengaturanAkun() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [saved, setSaved] = useState<string | null>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    updateAdminCredentials({
      username: username || undefined,
      password: password || undefined,
    });
    setSaved("Perubahan tersimpan");
    setTimeout(() => setSaved(null), 2000);
    setUsername("");
    setPassword("");
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-md">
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
            <CardTitle>Pengaturan Akun Admin</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="grid gap-3">
              <div>
                <label className="text-sm">Username Baru</label>
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="opsional"
                />
              </div>
              <div>
                <label className="text-sm">Password Baru</label>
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
      </div>
    </AppLayout>
  );
}
