import { Button } from "@/components/ui/button";
import {
  Download,
  FileCode2,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  Shield,
  ShoppingCart,
  Upload,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import type { NavPage } from "../types";

const navItems: {
  page: NavPage;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
  { page: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { page: "inventory", label: "Inventory", icon: Package },
  { page: "import", label: "Import", icon: Upload },
  { page: "export", label: "Export", icon: Download },
  { page: "templates", label: "Templates", icon: FileCode2 },
  { page: "settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const { role, username, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center flex-shrink-0">
          <ShoppingCart size={15} className="text-sidebar-primary-foreground" />
        </div>
        <span className="font-bold text-sm text-sidebar-accent-foreground tracking-tight">
          OmniCommerce
        </span>
      </div>

      <nav className="flex-1 px-2 py-3 space-y-0.5" data-ocid="nav.panel">
        {navItems.map(({ page, label, icon: Icon }) => (
          <button
            key={page}
            type="button"
            data-ocid={`nav.${page}.link`}
            onClick={() => {
              onNavigate(page);
              setMobileOpen(false);
            }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-[13px] font-medium transition-colors ${
              currentPage === page
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
            }`}
          >
            <Icon size={15} className="flex-shrink-0" />
            {label}
          </button>
        ))}
      </nav>

      <div className="px-3 py-3 border-t border-sidebar-border space-y-2">
        <div className="flex items-center gap-2 px-2">
          <div className="w-7 h-7 rounded-full bg-sidebar-primary flex items-center justify-center flex-shrink-0">
            <span className="text-[10px] font-bold text-sidebar-primary-foreground uppercase">
              {username?.[0] ?? "U"}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-semibold text-sidebar-accent-foreground truncate">
              {username}
            </p>
            {role === "admin" && (
              <div className="flex items-center gap-1 mt-0.5">
                <Shield size={9} className="text-sidebar-primary" />
                <span className="text-[10px] text-sidebar-primary">Admin</span>
              </div>
            )}
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={logout}
          data-ocid="nav.logout.button"
          className="w-full justify-start gap-2 text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent/60 h-8 text-[12px]"
        >
          <LogOut size={13} />
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden md:flex w-52 flex-shrink-0 flex-col h-screen sticky top-0">
        <SidebarContent />
      </aside>

      <div className="md:hidden fixed top-3 left-3 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-ocid="nav.menu.button"
          className="h-8 w-8 bg-card"
        >
          {mobileOpen ? <X size={14} /> : <Menu size={14} />}
        </Button>
      </div>

      {mobileOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 z-40 bg-black/50"
            onClick={() => setMobileOpen(false)}
            onKeyDown={(e) => e.key === "Escape" && setMobileOpen(false)}
            role="button"
            tabIndex={0}
            aria-label="Close menu"
          />
          <aside className="md:hidden fixed inset-y-0 left-0 z-50 w-52 flex flex-col shadow-xl">
            <SidebarContent />
          </aside>
        </>
      )}
    </>
  );
}
