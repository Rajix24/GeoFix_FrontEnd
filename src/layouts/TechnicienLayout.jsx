import { useState } from "react";
import { Link, Navigate, NavLink, Outlet, useNavigate } from "react-router";
// import { auth_logOut } from "@/apis/auth";
import Cookies from "js-cookie";
import { BarChart3, Building2, LogOut, Menu, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const navigation = [
  { label: "Tableau de bord", to: "/technicien", Icon: BarChart3 },
  { label: "Site disponible", to: "/technicien/sites", Icon: Building2 },
  { label: "Mes interventions", to: "/technicien/interventions", Icon: Wrench },
];

export default function TechnicienLayout() {
  const [menuOpen, setMenuOpen] = useState(true);
  const navigate = useNavigate();
  const logout = () => {
    Cookies.remove("user");
    Cookies.remove("access_token");
    navigate("/auth/login", { replace: true });
  };

  const user = JSON.parse(Cookies.get("user") || null);
  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }
  return (
    <div className="min-h-svh bg-background text-foreground md:grid md:grid-cols-[240px_minmax(0,1fr)] flex">
      <aside
        className={`${menuOpen ? "block" : "hidden"} border-r bg-muted/30 p-4 md:flex md:flex-col`}
      >
        <Link
          to="/client"
          className="flex h-10 items-center gap-2 px-2 font-semibold"
        >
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
          {navigation.map(({ label, to, Icon }) => (
            <NavLink
              key={label}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`
              }
            >
              <Icon className="size-4" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto pt-4">
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={logout}
          >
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
            className="md:hidden"
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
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
