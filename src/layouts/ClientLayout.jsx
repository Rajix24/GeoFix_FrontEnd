import { useState } from "react";
import { Link, Navigate, Outlet, useNavigate } from "react-router";
import Cookies from "js-cookie";
import {
  BarChart3,
  Building2,
  LogOut,
  Menu,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const navigation = [
  { label: "Tableau de bord", to: "/client", icon: BarChart3 },
  { label: "Mes sites", to: "/client/sites", icon: Building2 },
  { label: "Mes interventions", to: "/client/interventions", icon: Wrench },
];

export default function ClientLayout() {
  const [menuOpen, setMenuOpen] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(Cookies.get("user") || "null");

  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  const logout = () => {
    Cookies.remove("user");
    Cookies.remove("access_token");
    navigate("/auth/login", { replace: true });
  };

  return (
    <div className={`min-h-svh bg-background text-foreground grid ${menuOpen ? "grid-cols-[240px_minmax(0,1fr)]" : "grid-cols-[0_minmax(0,1fr)]"}`}>
      <aside
        id="client-sidebar"
        className={`${menuOpen ? "flex" : "hidden"} flex-col border-r bg-muted/30 p-4`}
      >
        <Link to="/client" className="flex h-10 items-center gap-2 px-2 font-semibold">
          <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Building2 className="size-4" />
          </span>
          GeoFix
        </Link>

        <Separator className="my-4" />
        <p className="px-2 pb-2 text-xs font-medium text-muted-foreground">
          Espace client
        </p>
        <nav className="flex flex-col gap-1">
          {navigation.map(({ label, to, icon: Icon }, index) => (
            <Button
              key={label}
              render={<Link to={to} />}
              nativeButton={false}
              variant={index === 0 ? "secondary" : "ghost"}
              className="justify-start"
            >
              <Icon />
              {label}
            </Button>
          ))}
        </nav>

        <div className="mt-auto pt-4">
          <Button variant="ghost" className="w-full justify-start" onClick={logout}>
            <LogOut />
            Se déconnecter
          </Button>
        </div>
      </aside>
          {/* that the main content  */}
      <div className="flex min-h-svh min-w-0 flex-col ">
        <header className="flex h-14 items-center gap-3 border-b px-4 md:px-6">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="shrink-0"
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
            aria-controls="client-sidebar"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Menu />
          </Button>
          <Separator orientation="vertical" className="hidden h-5 md:block" />
          <div className="text-sm font-medium">Espace client</div>
          <div className="ml-auto text-sm text-muted-foreground">
            {user.name || user.nom || user.email || "Client"}
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
