import { PropsWithChildren } from "react";
import AppHeader from "./AppHeader";

export default function AppLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-white to-secondary/40">
      <AppHeader />
      <main className="container mx-auto px-4 py-6 pb-24 sm:pb-8">{children}</main>
      <footer className="container mx-auto px-4 py-4 text-center">
        <p className="text-sm text-muted-foreground">
          © 2025 hak cipta Kel. Bara Baraya Selatan Kota Makassar
        </p>
      </footer>
    </div>
  );
}
