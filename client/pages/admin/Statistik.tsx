import AppLayout from "@/components/layout/AppLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { listAllWarga } from "@/lib/auth";
import { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
} from "recharts";

function useWargaStats() {
  const warga = listAllWarga();
  const total = warga.length;
  const pending = warga.filter((w) => w.status === "pending").length;
  const approved = warga.filter((w) => w.status === "approved").length;
  const byDay = useMemo(() => {
    const days = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      const key = d.toISOString().slice(0, 10);
      return {
        key,
        label: d.toLocaleDateString(undefined, {
          day: "2-digit",
          month: "2-digit",
        }),
        count: 0,
      };
    });
    const map = new Map(days.map((d) => [d.key, d]));
    for (const u of warga) {
      const k = new Date(u.createdAt).toISOString().slice(0, 10);
      if (map.has(k)) map.get(k)!.count += 1;
    }
    return days.map((d) => ({ label: d.label, count: d.count }));
  }, [warga]);
  return { total, pending, approved, byDay };
}

export default function Statistik() {
  const { total, pending, approved, byDay } = useWargaStats();
  return (
    <AppLayout>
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

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Total Akun Warga</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Menunggu Verifikasi</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{pending}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Disetujui</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{approved}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Pendaftaran 7 Hari Terakhir</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byDay}>
                <XAxis dataKey="label" tickLine={false} axisLine={false} />
                <YAxis allowDecimals={false} width={30} />
                <Tooltip cursor={{ fill: "rgba(16,185,129,0.08)" }} />
                <Bar
                  dataKey="count"
                  fill="hsl(var(--primary))"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
