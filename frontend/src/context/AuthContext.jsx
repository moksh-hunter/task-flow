import { createContext, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import { getCurrentUser, loginUser, registerUser } from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("taskflow_token"));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("taskflow_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [booting, setBooting] = useState(true);

  const persistSession = (session) => {
    localStorage.setItem("taskflow_token", session.access_token);
    localStorage.setItem("taskflow_user", JSON.stringify(session.user));
    setToken(session.access_token);
    setUser(session.user);
  };

  const login = async (payload) => {
    const { data } = await loginUser(payload);
    persistSession(data);
    toast.success("Welcome back");
  };

  const register = async (payload) => {
    const { data } = await registerUser(payload);
    persistSession(data);
    toast.success("Account created");
  };

  const logout = () => {
    localStorage.removeItem("taskflow_token");
    localStorage.removeItem("taskflow_user");
    setToken(null);
    setUser(null);
    toast.success("Logged out");
  };

  useEffect(() => {
    const verifySession = async () => {
      if (!token) {
        setBooting(false);
        return;
      }
      try {
        const { data } = await getCurrentUser();
        setUser(data);
        localStorage.setItem("taskflow_user", JSON.stringify(data));
      } catch {
        logout();
      } finally {
        setBooting(false);
      }
    };
    verifySession();
  }, []);

  useEffect(() => {
    const onExpired = () => {
      setToken(null);
      setUser(null);
      toast.error("Session expired. Please sign in again.");
    };
    window.addEventListener("auth-expired", onExpired);
    return () => window.removeEventListener("auth-expired", onExpired);
  }, []);

  const value = useMemo(
    () => ({ token, user, booting, isAuthenticated: Boolean(token), login, register, logout }),
    [token, user, booting],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
