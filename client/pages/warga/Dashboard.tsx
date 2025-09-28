import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getSession, getWargaByNik } from "@/lib/auth";
import { listNotificationsByNik, markAllRead } from "@/lib/notifications";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";

export default function WargaDashboard() {
  const session = getSession();
  const nik = session?.role === "warga" ? session.id : null;
  const [notifs, setNotifs] = useState<any[]>([]);
  const [wargaData, setWargaData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Load data saat komponen dimount
  useEffect(() => {
    async function loadData() {
      if (!nik) {
        setIsLoading(false);
        return;
      }
      
      try {
        const [warga, notifications] = await Promise.all([
          getWargaByNik(nik),
          listNotificationsByNik(nik)
        ]);
        
        setWargaData(warga);
        setNotifs(notifications);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    }
    
    loadData();
  }, [nik]);

  // Refresh notifikasi setiap 5 detik untuk real-time updates
  useEffect(() => {
    if (!nik) return;

    const interval = setInterval(async () => {
      try {
        const newNotifs = await listNotificationsByNik(nik);
        setNotifs(prevNotifs => {
          // Cek apakah ada notifikasi baru
          const newUnreadCount = newNotifs.filter(n => !n.read).length;
          const prevUnreadCount = prevNotifs.filter(n => !n.read).length;
          
          if (newUnreadCount > prevUnreadCount) {
            // Ada notifikasi baru, tampilkan toast
            const latestNotif = newNotifs.find(n => !n.read);
            if (latestNotif) {
            toast({
              title: "🔔 Notifikasi Baru",
              description: latestNotif.message,
              duration: 5000,
            });
          }
        }
        
          return newNotifs;
        });
      } catch (error) {
        console.error('Error refreshing notifications:', error);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [nik, toast]);

  const handleMarkAllRead = async () => {
    if (nik) {
      try {
        await markAllRead(nik);
        const notifications = await listNotificationsByNik(nik);
        setNotifs(notifications);
        toast({
          title: "✅ Notifikasi",
          description: "Semua notifikasi telah ditandai sebagai dibaca",
          duration: 3000,
        });
      } catch (error) {
        console.error('Error marking notifications as read:', error);
      }
    }
  };

  const unreadCount = notifs.filter(n => !n.read).length;

  if (isLoading) {
    return (
      <AppLayout>
        <div className="text-center py-8">
          <p className="text-muted-foreground">Memuat dashboard...</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-4xl">
        <div className="mb-4">
          <h1 className="text-2xl font-bold">
            {wargaData ? `Selamat datang, ${wargaData.nama}!` : "Dasbor Warga"}
          </h1>
          {wargaData && (
            <p className="text-sm text-muted-foreground mt-1">
              NIK: {wargaData.nik} • {wargaData.alamat}
            </p>
          )}
        </div>

        {nik && (
          <Card className="mb-4">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  Notifikasi
                  {unreadCount > 0 && (
                    <Badge variant="destructive" className="text-xs">
                      {unreadCount} baru
                    </Badge>
                  )}
                </CardTitle>
                {unreadCount > 0 && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleMarkAllRead}
                    className="text-xs"
                  >
                    Tandai Semua Dibaca
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {notifs.length === 0 && (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-2">📭</div>
                    <p className="text-sm text-muted-foreground">
                      Belum ada notifikasi.
                    </p>
                  </div>
                )}
                {notifs.map((n) => (
                  <div 
                    key={n.id} 
                    className={`rounded-lg border p-4 transition-colors ${
                      !n.read 
                        ? 'bg-blue-50 border-blue-200 shadow-sm' 
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {!n.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                          <p className={`text-sm font-medium ${
                            !n.read ? 'text-blue-900' : 'text-gray-700'
                          }`}>
                            {n.message}
                          </p>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {new Date(n.createdAt).toLocaleString()}
                        </p>
                      </div>
                      {!n.read && (
                        <Badge variant="secondary" className="text-xs">
                          Baru
                        </Badge>
                      )}
                    </div>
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
