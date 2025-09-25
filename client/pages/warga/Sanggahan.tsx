import AppLayout from "@/components/layout/AppLayout";
import PlaceholderPage from "@/components/PlaceholderPage";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Sanggahan() {
  return (
    <AppLayout>
      <div className="mb-4">
        <Link to="/warga"><Button size="sm" className="bg-amber-500 text-white hover:bg-amber-500/90">← Kembali ke Dasbor</Button></Link>
      </div>
      <PlaceholderPage title="Sanggahan" desc="Ajukan sanggahan untuk diri sendiri atau warga lain." />
    </AppLayout>
  );
}
