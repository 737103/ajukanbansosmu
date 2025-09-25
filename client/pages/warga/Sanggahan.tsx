import AppLayout from "@/components/layout/AppLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getSession } from "@/lib/auth";
import {
  createSanggahan,
  deleteSanggahan,
  listSanggahanByPengaju,
} from "@/lib/data";
import { FormEvent, useMemo, useState } from "react";

export default function Sanggahan() {
  const session = getSession();
  const myNik = session?.role === "warga" ? session.id : null;
  const [mode, setMode] = useState<"self" | "other">("self");
  const [targetNik, setTargetNik] = useState("");
  const [alasan, setAlasan] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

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

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const tgt = mode === "self" ? myNik! : targetNik.trim();
    if (mode === "other" && !/^\d{16}$/.test(tgt)) return;
    if (!alasan.trim()) return;
    createSanggahan({ pengajuNik: myNik!, targetNik: tgt, alasan });
    setTargetNik("");
    setAlasan("");
    setRefreshKey((k) => k + 1);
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
                </div>
              )}
              <div>
                <label className="text-sm">Alasan</label>
                <textarea
                  value={alasan}
                  onChange={(e) => setAlasan(e.target.value)}
                  className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  rows={4}
                  placeholder="Jelaskan alasan sanggahan."
                />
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
