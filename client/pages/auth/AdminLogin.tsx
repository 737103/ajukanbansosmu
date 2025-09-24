import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { loginAdmin } from "@/lib/auth";
import { FormEvent, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function AdminLogin() {
  const nav = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const res = loginAdmin(username, password);
    if (res.ok) {
      nav("/admin");
    } else {
      setError(res.error);
    }
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-md">
        <Card>
          <CardHeader>
            <CardTitle>Login Admin Kelurahan</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="grid gap-3">
              <div>
                <label className="text-sm">Username</label>
                <Input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="admin" />
              </div>
              <div>
                <label className="text-sm">Password</label>
                <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="••••••" />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit">Masuk</Button>
            </form>
            <p className="text-xs text-muted-foreground mt-3">Default: admin / barsel123</p>
            <div className="mt-4 flex justify-center">
              <Link to="/"><Button size="sm" className="bg-amber-500 text-white hover:bg-amber-500/90">← Kembali ke Beranda</Button></Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
