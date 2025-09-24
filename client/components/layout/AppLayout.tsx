import { PropsWithChildren } from "react";
import AppHeader from "./AppHeader";

export default function AppLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-white to-secondary/40">
      <AppHeader />
      <main className="container mx-auto px-4 py-6 pb-24 sm:pb-8">{children}</main>
    </div>
  );
}
