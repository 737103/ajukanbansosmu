import "./global.css";

import { createRoot } from "react-dom/client";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { initStore } from "./lib/auth";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AdminLogin from "./pages/auth/AdminLogin";
import WargaLogin from "./pages/auth/WargaLogin";
import Register from "./pages/auth/Register";
import AdminDashboard from "./pages/admin/Dashboard";
import VerifikasiAkun from "./pages/admin/VerifikasiAkun";
import Statistik from "./pages/admin/Statistik";
import KelolaBansos from "./pages/admin/KelolaBansos";
import KelolaSanggahan from "./pages/admin/KelolaSanggahan";
import PengaturanAkun from "./pages/admin/PengaturanAkun";
import WargaDashboard from "./pages/warga/Dashboard";
import AjukanBansos from "./pages/warga/AjukanBansos";
import Sanggahan from "./pages/warga/Sanggahan";

const queryClient = new QueryClient();

// Initialize Supabase store on app start
initStore();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true
          }}
        >
        <Routes>
          <Route path="/" element={<Index />} />

          <Route path="/auth/admin-login" element={<AdminLogin />} />
          <Route path="/auth/warga-login" element={<WargaLogin />} />
          <Route path="/auth/register" element={<Register />} />

          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/statistik" element={<Statistik />} />
          <Route path="/admin/verifikasi" element={<VerifikasiAkun />} />
          <Route path="/admin/kelola-bansos" element={<KelolaBansos />} />
          <Route path="/admin/kelola-sanggahan" element={<KelolaSanggahan />} />
          <Route path="/admin/pengaturan-akun" element={<PengaturanAkun />} />

          <Route path="/warga" element={<WargaDashboard />} />
          <Route path="/warga/ajukan-bansos" element={<AjukanBansos />} />
          <Route path="/warga/sanggahan" element={<Sanggahan />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

createRoot(document.getElementById("root")!).render(<App />);
