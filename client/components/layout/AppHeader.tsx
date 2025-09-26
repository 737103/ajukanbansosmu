import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getSession, logout } from "@/lib/auth";

export default function AppHeader() {
  const loc = useLocation();
  const nav = useNavigate();
  const session = getSession();

  function handleLogout() {
    logout();
    nav("/");
  }

  const isActive = (path: string) => loc.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-primary/10 grid place-items-center">
            <span className="text-primary font-black">UBS</span>
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold">AjukanBansosmu</p>
            <p className="text-[11px] text-muted-foreground">
              Kel. Bara Baraya Selatan
            </p>
          </div>
        </Link>

        <nav className="hidden sm:flex items-center gap-2">
          <Link to="/auth/warga-login">
            <Button
              variant={isActive("/auth/warga-login") ? "default" : "ghost"}
              size="sm"
            >
              Login Warga
            </Button>
          </Link>
          <Link to="/auth/admin-login">
            <Button
              variant={isActive("/auth/admin-login") ? "default" : "ghost"}
              size="sm"
            >
              Login Admin
            </Button>
          </Link>
          <Link to="/auth/register">
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              size="sm"
            >
              Daftar Akun
            </Button>
          </Link>
          {session && (
            <Button onClick={handleLogout} variant="outline" size="sm">
              Keluar
            </Button>
          )}
        </nav>
        {session && (
          <div className="sm:hidden">
            <Button
              onClick={handleLogout}
              size="sm"
              className="bg-amber-500 text-white hover:bg-amber-500/90"
            >
              Keluar
            </Button>
          </div>
        )}
      </div>
      {/* Bottom nav for mobile */}
      <div className="hidden">
        <div className="mx-auto w-[92%] rounded-2xl border bg-card p-2 shadow-lg grid grid-cols-3 gap-2">
          <Link
            to="/auth/warga-login"
            className={cn(
              "text-center text-xs py-2 rounded-md",
              isActive("/auth/warga-login") &&
                "bg-primary text-primary-foreground",
            )}
          >
            Warga
          </Link>
          <Link
            to="/auth/admin-login"
            className={cn(
              "text-center text-xs py-2 rounded-md",
              isActive("/auth/admin-login") &&
                "bg-primary text-primary-foreground",
            )}
          >
            Admin
          </Link>
          <Link
            to="/auth/register"
            className={cn(
              "text-center text-xs py-2 rounded-md",
              isActive("/auth/register") &&
                "bg-primary text-primary-foreground",
            )}
          >
            Daftar
          </Link>
        </div>
      </div>
    </header>
  );
}
