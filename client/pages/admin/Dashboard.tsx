import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <AppLayout>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-bold mb-4">Dasbor Admin Kelurahan</h1>
        <div className="grid gap-4 md:grid-cols-3">
          <Link to="/admin/statistik">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader><CardTitle>Statistik</CardTitle></CardHeader>
              <CardContent><p className="text-sm text-muted-foreground">Ringkasan data bansos dan akun.</p></CardContent>
            </Card>
          </Link>
          <Link to="/admin/verifikasi">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader><CardTitle>Verifikasi Akun</CardTitle></CardHeader>
              <CardContent><p className="text-sm text-muted-foreground">Terima, Hapus, dan Reset password.</p></CardContent>
            </Card>
          </Link>
          <Link to="/admin/kelola-bansos">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader><CardTitle>Kelola Bansos</CardTitle></CardHeader>
              <CardContent><p className="text-sm text-muted-foreground">Pengelolaan data bansos.</p></CardContent>
            </Card>
          </Link>
          <Link to="/admin/kelola-sanggahan">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader><CardTitle>Kelola Sanggahan</CardTitle></CardHeader>
              <CardContent><p className="text-sm text-muted-foreground">Kelola sanggahan warga.</p></CardContent>
            </Card>
          </Link>
          <Link to="/admin/pengaturan-akun">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader><CardTitle>Pengaturan akun admin</CardTitle></CardHeader>
              <CardContent><p className="text-sm text-muted-foreground">Ubah username/password admin.</p></CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}
