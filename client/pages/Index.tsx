import { DemoResponse } from "@shared/api";
import { useEffect, useState } from "react";

import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { initStore } from "@/lib/auth";

export default function Index() {
  useEffect(() => {
    initStore();
  }, []);

  return (
    <AppLayout>
      <section className="mx-auto max-w-5xl">
        <div className="rounded-2xl border bg-card p-6 md:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-center">
            <div className="md:w-1/2">
              <h1 className="text-2xl md:text-3xl font-extrabold leading-tight">
                Usul Bansos Kelurahan
                <span className="block text-primary">Bara Baraya Selatan</span>
              </h1>
              <p className="mt-3 text-muted-foreground text-sm md:text-base">
                Aplikasi pengusulan bantuan sosial yang mobile friendly untuk Warga dan Admin Kelurahan. Daftar akun dengan NIK, tunggu verifikasi admin, lalu ajukan bansos atau kelola sanggahan.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/auth/register"><Button size="lg">Daftar Akun</Button></Link>
                <Link to="/auth/warga-login"><Button variant="outline" size="lg">Login Warga</Button></Link>
                <Link to="/auth/admin-login"><Button variant="ghost" size="lg">Login Admin</Button></Link>
              </div>
            </div>
            <div className="md:w-1/2 w-full">
              <div className="rounded-xl bg-gradient-to-br from-primary/15 to-amber-200/40 border p-5">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-white p-4 border">
                    <p className="text-xs text-muted-foreground">Warga</p>
                    <p className="font-semibold">Daftar & Login</p>
                    <p className="mt-1 text-xs text-muted-foreground">NIK + password, menunggu verifikasi admin.</p>
                  </div>
                  <div className="rounded-lg bg-white p-4 border">
                    <p className="text-xs text-muted-foreground">Admin</p>
                    <p className="font-semibold">Verifikasi Akun</p>
                    <p className="mt-1 text-xs text-muted-foreground">Terima, Hapus, dan Reset password.</p>
                  </div>
                  <div className="rounded-lg bg-white p-4 border">
                    <p className="text-xs text-muted-foreground">Dasbor Warga</p>
                    <p className="font-semibold">Ajukan Bansos</p>
                    <p className="mt-1 text-xs text-muted-foreground">Sanggahan diri sendiri & warga lain.</p>
                  </div>
                  <div className="rounded-lg bg-white p-4 border">
                    <p className="text-xs text-muted-foreground">Dasbor Admin</p>
                    <p className="font-semibold">Statistik & Kelola</p>
                    <p className="mt-1 text-xs text-muted-foreground">Bansos, Sanggahan, Pengaturan Admin.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl mt-8">
        <h2 className="text-lg font-semibold mb-3">Alur Singkat</h2>
        <ol className="grid gap-3 md:grid-cols-3">
          <li className="rounded-lg border bg-card p-4">
            <p className="text-sm font-medium">1. Warga daftar akun</p>
            <p className="text-xs text-muted-foreground">Gunakan NIK unik dan password. Satu NIK hanya bisa daftar sekali.</p>
          </li>
          <li className="rounded-lg border bg-card p-4">
            <p className="text-sm font-medium">2. Admin verifikasi</p>
            <p className="text-xs text-muted-foreground">Admin menerima/menolak, atau reset password bila diperlukan.</p>
          </li>
          <li className="rounded-lg border bg-card p-4">
            <p className="text-sm font-medium">3. Akses fitur</p>
            <p className="text-xs text-muted-foreground">Warga login setelah diterima. Admin kelola bansos & sanggahan.</p>
          </li>
        </ol>
      </section>
    </AppLayout>
  );
}
