import { Menu, Moon, Sun, LogOut, CheckSquare } from "lucide-react";
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Button from "../components/Button.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const { darkMode, setDarkMode } = useTheme();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 border-r border-slate-200 bg-white px-4 py-5 transition-transform dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-md bg-teal-600 text-white">
            <CheckSquare className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-bold">TaskFlow</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Personal workspace</p>
          </div>
        </div>

        <nav className="mt-8 space-y-1">
          <a className="block rounded-md bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-700 dark:bg-teal-950 dark:text-teal-300">
            Dashboard
          </a>
        </nav>
      </aside>

      {sidebarOpen ? (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-20 bg-slate-950/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 sm:px-6">
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="h-10 w-10 p-0 lg:hidden" onClick={() => setSidebarOpen(true)} aria-label="Open sidebar">
              <Menu className="h-5 w-5" />
            </Button>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Signed in as</p>
              <p className="max-w-48 truncate text-sm font-semibold sm:max-w-xs">{user?.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              className="h-10 w-10 p-0"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button variant="secondary" onClick={logout}>
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </header>

        <Outlet />
      </div>
    </div>
  );
}
