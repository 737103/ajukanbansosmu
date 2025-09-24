import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

export default function WargaDashboard() {
  return (
    <AppLayout>
      <div className="mx-auto max-w-4xl">
        <h1 className="text-2xl font-bold mb-4">Dasbor Warga</h1>
        <div className="grid gap-4 md:grid-cols-2">
          <Link to="/warga/ajukan-bansos">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader><CardTitle>Ajukan Bansos</CardTitle></CardHeader>
              <CardContent><p className="text-sm text-muted-foreground">Ajukan bantuan sosial.</p></CardContent>
            </Card>
          </Link>
          <Link to="/warga/sanggahan">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader><CardTitle>Sanggahan</CardTitle></CardHeader>
              <CardContent><p className="text-sm text-muted-foreground">Sanggahan diri sendiri dan warga lain.</p></CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}
