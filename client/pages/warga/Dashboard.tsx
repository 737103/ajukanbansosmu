import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { getSession } from "@/lib/auth";
import { listNotificationsByNik } from "@/lib/notifications";

export default function WargaDashboard() {
  const session = getSession();
  const nik = session?.role === "warga" ? session.id : null;
  const notifs = nik ? listNotificationsByNik(nik) : [];
  return (
    <AppLayout>
      <div className="mx-auto max-w-4xl">
        <h1 className="text-2xl font-bold mb-4">Dasbor Warga</h1>

        {nik && (
          <Card className="mb-4">
            <CardHeader>
              <CardTitle>Notifikasi</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {notifs.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    Belum ada notifikasi.
                  </p>
                )}
                {notifs.map((n) => (
                  <div key={n.id} className="rounded border p-2 text-sm">
                    <p>{n.message}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(n.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          <Link to="/warga/ajukan-bansos">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle>Ajukan Bansos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Ajukan bantuan sosial.
                </p>
              </CardContent>
            </Card>
          </Link>
          <Link to="/warga/sanggahan">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle>Sanggahan</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Sanggahan diri sendiri dan warga lain.
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}
