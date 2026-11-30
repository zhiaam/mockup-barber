"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  ShoppingBag,
  Package,
  Scissors,
  Users,
  FileText,
  LogOut,
  ArrowLeft,
  Menu,
  X,
  ShieldCheck,
  UserCheck,
  Sun,
  Moon,
} from "lucide-react";
import { getStoredUser, logoutStaff } from "@/lib/auth";
import { useTheme } from "@/lib/ThemeContext";
import SyncStatusBar from "@/components/dashboard/SyncStatusBar";

const allNavItems = [
  {
    name: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["admin"],
  },
  {
    name: "Appointments",
    href: "/dashboard/bookings",
    icon: CalendarDays,
    roles: ["admin", "employee"],
  },
  {
    name: "Shop Orders",
    href: "/dashboard/orders",
    icon: ShoppingBag,
    roles: ["admin"],
  },
  {
    name: "Products Catalog",
    href: "/dashboard/products",
    icon: Package,
    roles: ["admin", "employee"],
  },
  {
    name: "Services & Cuts",
    href: "/dashboard/services",
    icon: Scissors,
    roles: ["admin"],
  },
  {
    name: "Staff & Roles",
    href: "/dashboard/employees",
    icon: Users,
    roles: ["admin"],
  },
  {
    name: "Financial Reports",
    href: "/dashboard/reports",
    icon: FileText,
    roles: ["admin"],
  },
];

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const user = getStoredUser();

    if (!user) {
      const fallbackAdmin = {
        name: "Shop Administrator",
        email: "admin@gmail.com",
        role: "admin",
      };
      setCurrentUser(fallbackAdmin);
      setIsReady(true);
      return;
    }

    setCurrentUser(user);
    setIsReady(true);

    // Enforce role-based route restriction
    if (user.role === "employee") {
      const allowedPaths = ["/dashboard/bookings", "/dashboard/products"];
      if (!allowedPaths.includes(pathname)) {
        router.replace("/dashboard/bookings");
      }
    }
  }, [pathname, router]);

  const handleSignOut = async () => {
    await logoutStaff();
    router.push("/login");
  };

  const currentRole = currentUser?.role || "admin";
  const visibleNavItems = allNavItems.filter((item) =>
    item.roles.includes(currentRole)
  );

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-gray-900 dark:bg-[#0c0c0c] dark:text-white flex flex-col md:flex-row transition-colors duration-200">
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between px-6 py-4 bg-white dark:bg-[#121212] border-b border-gray-200 dark:border-white/10">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Scissors className="text-accent" size={20} />
          <span className="font-black uppercase tracking-wider text-sm text-gray-900 dark:text-white">
            Barber <span className="text-accent">Dashboard</span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300"
            aria-label="Toggle navigation"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-40 h-screen w-64 shrink-0 bg-white dark:bg-[#121212] border-r border-gray-200 dark:border-white/10 flex flex-col justify-between p-6 transition-transform duration-300 md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div>
          {/* Brand */}
          <div className="mb-6 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent border border-accent/20">
                <Scissors size={20} />
              </div>
              <div>
                <span className="font-black uppercase tracking-[2px] text-base text-gray-900 dark:text-white block">
                  BARBER<span className="text-accent">SHOP</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[2px] text-accent">
                  Management
                </span>
              </div>
            </Link>

            {/* Desktop Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="hidden md:flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:border-accent transition-colors"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? (
                <Sun size={16} className="text-amber-400" />
              ) : (
                <Moon size={16} />
              )}
            </button>
          </div>

          {/* User Role Card */}
          {currentUser && (
            <div className="mb-6 rounded-2xl bg-gray-50 border border-gray-200 dark:bg-white/[0.03] dark:border-white/10 p-3 flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-accent">
                {currentUser.role === "admin" ? (
                  <ShieldCheck size={18} />
                ) : (
                  <UserCheck size={18} />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-xs font-bold text-gray-900 dark:text-white block truncate">
                  {currentUser.name}
                </span>
                <span
                  className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mt-0.5 ${
                    currentUser.role === "admin"
                      ? "bg-accent/20 text-accent border border-accent/30"
                      : "bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/30"
                  }`}
                >
                  {currentUser.role === "admin" ? "Admin" : "Employee"}
                </span>
              </div>
            </div>
          )}

          {/* Nav Items */}
          <nav className="space-y-1">
            {visibleNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs uppercase tracking-[1.5px] font-bold transition-all ${
                    isActive
                      ? "bg-accent text-primary shadow-[0_0_20px_rgba(193,154,107,0.35)]"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
                  }`}
                >
                  <Icon size={16} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer / Back & Sign Out */}
        <div className="pt-4 border-t border-gray-200 dark:border-white/10 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs uppercase tracking-[1px] font-semibold text-gray-600 hover:text-accent dark:text-gray-400 dark:hover:text-accent transition-colors"
          >
            <ArrowLeft size={15} />
            Live Website
          </Link>

          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-2.5 px-4 py-2 rounded-xl border border-red-500/20 text-red-500 hover:bg-red-500/10 text-xs uppercase tracking-[1px] font-bold transition-all"
          >
            <LogOut size={15} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-6 md:p-10 overflow-y-auto">
        <SyncStatusBar />
        {isReady && children}
      </main>
    </div>
  );
}
