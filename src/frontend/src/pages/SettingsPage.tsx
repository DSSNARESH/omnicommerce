import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Key, Monitor, ShoppingCart, User } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

export function SettingsPage() {
  const { role, username } = useAuth();
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("omnicommerce_theme") === "dark",
  );

  const toggleDark = (v: boolean) => {
    setDarkMode(v);
    localStorage.setItem("omnicommerce_theme", v ? "dark" : "light");
    document.documentElement.classList.toggle("dark", v);
  };

  return (
    <div className="p-6 space-y-5 animate-fade-in" data-ocid="settings.page">
      <div>
        <h1 className="text-xl font-bold">Settings</h1>
        <p className="text-xs text-muted-foreground">
          App configuration and preferences
        </p>
      </div>

      {/* App Info */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-1.5">
            <ShoppingCart size={14} /> App Info
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Application</span>
            <span className="font-semibold">OmniCommerce</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span className="text-muted-foreground">Version</span>
            <span>1.0.0</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span className="text-muted-foreground">Platform</span>
            <span>Multi-Platform Product Manager</span>
          </div>
        </CardContent>
      </Card>

      {/* Current User */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-1.5">
            <User size={14} /> Current User
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Username</span>
            <span className="font-semibold">{username}</span>
          </div>
          <Separator />
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Role</span>
            <Badge variant="secondary" className="text-[10px]">
              {role === "admin" ? "Admin" : "Viewer"}
            </Badge>
          </div>
          <Separator />
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Permissions</span>
            <span className="text-right">
              {role === "admin" ? "Full Access" : "Read Only"}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Demo Credentials */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-1.5">
            <Key size={14} /> Demo Credentials
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Admin</span>
            <code className="font-mono bg-muted px-1.5 py-0.5 rounded">
              admin / admin123
            </code>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span className="text-muted-foreground">Viewer</span>
            <code className="font-mono bg-muted px-1.5 py-0.5 rounded">
              viewer / viewer123
            </code>
          </div>
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-1.5">
            <Monitor size={14} /> Appearance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <Label htmlFor="dark-mode" className="text-xs cursor-pointer">
              Dark Mode
            </Label>
            <Switch
              id="dark-mode"
              checked={darkMode}
              onCheckedChange={toggleDark}
              data-ocid="settings.darkmode.switch"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
