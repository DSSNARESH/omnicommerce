import type React from "react";
import { createContext, useContext, useState } from "react";

type Role = "admin" | "viewer" | null;

interface AuthContextType {
  role: Role;
  username: string | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const CREDENTIALS: Record<
  string,
  { password: string; role: "admin" | "viewer" }
> = {
  admin: { password: "admin123", role: "admin" },
  viewer: { password: "viewer123", role: "viewer" },
};

const STORAGE_KEY_ROLE = "omnicommerce_role";
const STORAGE_KEY_USER = "omnicommerce_user";

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>(() => {
    return (localStorage.getItem(STORAGE_KEY_ROLE) as Role) ?? null;
  });
  const [username, setUsername] = useState<string | null>(() => {
    return localStorage.getItem(STORAGE_KEY_USER);
  });

  const login = (user: string, password: string): boolean => {
    const creds = CREDENTIALS[user];
    if (!creds || creds.password !== password) return false;
    setRole(creds.role);
    setUsername(user);
    localStorage.setItem(STORAGE_KEY_ROLE, creds.role);
    localStorage.setItem(STORAGE_KEY_USER, user);
    return true;
  };

  const logout = () => {
    setRole(null);
    setUsername(null);
    localStorage.removeItem(STORAGE_KEY_ROLE);
    localStorage.removeItem(STORAGE_KEY_USER);
  };

  return (
    <AuthContext.Provider value={{ role, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
