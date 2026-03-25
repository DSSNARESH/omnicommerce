import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { useAuth } from "./hooks/useAuth";
import { useProducts } from "./hooks/useProducts";
import { useTemplates } from "./hooks/useTemplates";
import { DashboardPage } from "./pages/DashboardPage";
import { ExportPage } from "./pages/ExportPage";
import { ImportPage } from "./pages/ImportPage";
import { InventoryPage } from "./pages/InventoryPage";
import { SettingsPage } from "./pages/SettingsPage";
import { TemplatesPage } from "./pages/TemplatesPage";
import type { NavPage } from "./types";

function LoginScreen() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 300));
    const ok = login(username, password);
    if (!ok) setError("Invalid username or password");
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-glow">
            <ShoppingCart size={24} className="text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">OmniCommerce</h1>
            <p className="text-xs text-muted-foreground mt-1">
              Multi-Platform Product Manager
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-card border border-border rounded-xl p-6 shadow-card space-y-4"
          data-ocid="auth.dialog"
        >
          <div className="space-y-1.5">
            <Label htmlFor="un">Username</Label>
            <Input
              id="un"
              data-ocid="auth.input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin or viewer"
              autoComplete="username"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="pw">Password</Label>
            <Input
              id="pw"
              data-ocid="auth.input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
            />
          </div>
          {error && (
            <p
              className="text-xs text-destructive"
              data-ocid="auth.error_state"
            >
              {error}
            </p>
          )}
          <Button
            type="submit"
            disabled={loading}
            className="w-full"
            data-ocid="auth.submit_button"
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
          <p className="text-[11px] text-muted-foreground text-center">
            <strong>admin</strong> / admin123 &nbsp;·&nbsp;{" "}
            <strong>viewer</strong> / viewer123
          </p>
        </form>

        <p className="text-[11px] text-muted-foreground text-center">
          © {new Date().getFullYear()}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}

function AppShell() {
  const [currentPage, setCurrentPage] = useState<NavPage>("dashboard");
  const productsHook = useProducts();
  const templatesHook = useTemplates();

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return (
          <DashboardPage
            productsHook={productsHook}
            onNavigate={setCurrentPage}
          />
        );
      case "inventory":
        return <InventoryPage productsHook={productsHook} />;
      case "import":
        return <ImportPage productsHook={productsHook} />;
      case "export":
        return (
          <ExportPage
            productsHook={productsHook}
            templatesHook={templatesHook}
          />
        );
      case "templates":
        return <TemplatesPage templatesHook={templatesHook} />;
      case "settings":
        return <SettingsPage />;
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 min-w-0 flex flex-col overflow-auto">
        <div className="flex-1">{renderPage()}</div>
        <footer className="px-6 py-3 border-t border-border">
          <p className="text-[11px] text-muted-foreground text-center">
            © {new Date().getFullYear()} OmniCommerce. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}

export default function App() {
  const { role } = useAuth();
  return (
    <>
      {role ? <AppShell /> : <LoginScreen />}
      <Toaster />
    </>
  );
}
