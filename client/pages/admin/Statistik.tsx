import AppLayout from "@/components/layout/AppLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { listAllWarga } from "@/lib/auth";
import { listAllBansos } from "@/lib/data";
import { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
  PieChart,
  Pie,
  Cell,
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

function useBansosStats() {
  const bansos = listAllBansos();
  
  const stats = useMemo(() => {
    const total = bansos.length;
    const diterima = bansos.filter((b) => b.status === "diterima").length;
    const ditolak = bansos.filter((b) => b.status === "ditolak").length;
    const diproses = bansos.filter((b) => b.status === "diproses").length;
    const diajukan = bansos.filter((b) => b.status === "diajukan").length;
    
    // Kategori bansos
    const pkh = bansos.filter((b) => b.kategori.toLowerCase().includes("pkh")).length;
    const bnpt = bansos.filter((b) => b.kategori.toLowerCase().includes("bnpt")).length;
    const kis = bansos.filter((b) => b.kategori.toLowerCase().includes("kis")).length;
    const nonBansos = bansos.filter((b) => 
      !b.kategori.toLowerCase().includes("pkh") && 
      !b.kategori.toLowerCase().includes("bnpt") && 
      !b.kategori.toLowerCase().includes("kis")
    ).length;
    
    return {
      total,
      diterima,
      ditolak,
      diproses,
      diajukan,
      pkh,
      bnpt,
      kis,
      nonBansos,
    };
  }, [bansos]);
  
  return stats;
}

function useSanggahanStats() {
  // Import data sanggahan dari localStorage
  const sanggahan = useMemo(() => {
    const raw = localStorage.getItem("ubs_sanggahan");
    return raw ? JSON.parse(raw) : [];
  }, []);
  
  const stats = useMemo(() => {
    const total = sanggahan.length;
    const diriSendiri = sanggahan.filter((s) => s.pengajuNik === s.targetNik).length;
    const wargaLain = sanggahan.filter((s) => s.pengajuNik !== s.targetNik).length;
    
    return {
      total,
      diriSendiri,
      wargaLain,
    };
  }, [sanggahan]);
  
  return stats;
}

export default function Statistik() {
  const { total, pending, approved, byDay } = useWargaStats();
  const bansosStats = useBansosStats();
  const sanggahanStats = useSanggahanStats();

  // Data untuk chart kategori bansos
  const kategoriData = [
    { name: "PKH", value: bansosStats.pkh, color: "#3B82F6" },
    { name: "BNPT", value: bansosStats.bnpt, color: "#10B981" },
    { name: "KIS", value: bansosStats.kis, color: "#F59E0B" },
    { name: "Non Bansos", value: bansosStats.nonBansos, color: "#EF4444" },
  ];

  // Data untuk chart status bansos
  const statusData = [
    { name: "Diterima", value: bansosStats.diterima, color: "#10B981" },
    { name: "Ditolak", value: bansosStats.ditolak, color: "#EF4444" },
    { name: "Diproses", value: bansosStats.diproses, color: "#F59E0B" },
    { name: "Diajukan", value: bansosStats.diajukan, color: "#6B7280" },
  ];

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

      {/* Statistik Akun Warga */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">📊 Statistik Akun Warga</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>👥</span> Total Akun Warga
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-blue-600">{total}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>⏳</span> Menunggu Verifikasi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-yellow-600">{pending}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>✅</span> Disetujui
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">{approved}</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Statistik Bansos */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">💰 Statistik Pengajuan Bansos</h2>
        
        {/* Total dan Status Bansos */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <span>📋</span> Total Ajuan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-gray-700">{bansosStats.total}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <span>✅</span> Diterima
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">{bansosStats.diterima}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <span>❌</span> Ditolak
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-red-600">{bansosStats.ditolak}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <span>⏳</span> Diproses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-yellow-600">{bansosStats.diproses + bansosStats.diajukan}</p>
            </CardContent>
          </Card>
        </div>

        {/* Kategori Bansos */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>🏷️</span> Kategori Bansos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-sm font-medium">PKH</span>
                  </div>
                  <Badge variant="secondary">{bansosStats.pkh}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm font-medium">BNPT</span>
                  </div>
                  <Badge variant="secondary">{bansosStats.bnpt}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-sm font-medium">KIS</span>
                  </div>
                  <Badge variant="secondary">{bansosStats.kis}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-sm font-medium">Non Bansos</span>
                  </div>
                  <Badge variant="secondary">{bansosStats.nonBansos}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>📊</span> Status Bansos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm font-medium">Diterima</span>
                  </div>
                  <Badge variant="secondary">{bansosStats.diterima}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-sm font-medium">Ditolak</span>
                  </div>
                  <Badge variant="secondary">{bansosStats.ditolak}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-sm font-medium">Diproses</span>
                  </div>
                  <Badge variant="secondary">{bansosStats.diproses}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                    <span className="text-sm font-medium">Diajukan</span>
                  </div>
                  <Badge variant="secondary">{bansosStats.diajukan}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Statistik Sanggahan */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">⚠️ Statistik Sanggahan</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>📝</span> Total Sanggahan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-purple-600">{sanggahanStats.total}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>👤</span> Diri Sendiri
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-blue-600">{sanggahanStats.diriSendiri}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>👥</span> Warga Lain
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-orange-600">{sanggahanStats.wargaLain}</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Chart Pendaftaran */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>📈</span> Pendaftaran 7 Hari Terakhir
          </CardTitle>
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
