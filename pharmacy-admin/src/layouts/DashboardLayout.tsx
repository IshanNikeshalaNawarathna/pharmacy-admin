"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { ChevronsLeft, ChevronsRight, Bell, LogOut, Menu, Search, X } from "lucide-react";
import { NAV_ITEMS } from "@/config/navigation";
import { COUNTRIES } from "@/config/countries";
import { useUiStore } from "@/store/uiStore";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";

function SidebarContent({
  collapsed,
  pathname,
  onNavigate,
  onClose,
}: {
  collapsed: boolean;
  pathname: string;
  onNavigate?: () => void;
  onClose?: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-on-brand">
            P
          </span>
          {!collapsed && <span className="truncate font-semibold">PharmaFlow</span>}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-1 text-muted hover:bg-surface-2"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav aria-label="Main" className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              href={item.path}
              onClick={onNavigate}
              title={item.label}
              className={cn(
                "flex items-center gap-3 rounded-input px-3 py-2 text-sm font-medium transition",
                pathname === item.path || pathname.startsWith(`${item.path}/`)
                  ? "bg-brand-50 text-brand-700"
                  : "text-muted hover:bg-surface-2 hover:text-fg",
                collapsed && "justify-center px-0",
              )}
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const {
    countryCode,
    setCountry,
    sidebarCollapsed,
    toggleSidebar,
    mobileNavOpen,
    setMobileNavOpen,
  } = useUiStore();

  return (
    <div className="min-h-screen bg-bg text-fg">
      {/* Desktop and tablet sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden border-r border-line bg-surface transition-[width] md:block",
          sidebarCollapsed ? "w-[72px]" : "w-64",
        )}
      >
        <SidebarContent collapsed={sidebarCollapsed} pathname={pathname} />
      </aside>

      {/* Mobile drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileNavOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 bg-surface shadow-xl">
            <SidebarContent
              collapsed={false}
              pathname={pathname}
              onNavigate={() => setMobileNavOpen(false)}
              onClose={() => setMobileNavOpen(false)}
            />
          </aside>
        </div>
      )}

      <div className={cn("transition-[padding] duration-200", sidebarCollapsed ? "md:pl-[72px]" : "md:pl-64")}>
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-surface/90 px-4 backdrop-blur md:px-6">
          <button
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open navigation"
            className="rounded-input p-2 text-muted hover:bg-surface-2 md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <button
            onClick={toggleSidebar}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden rounded-input p-2 text-muted hover:bg-surface-2 md:inline-flex"
          >
            {sidebarCollapsed ? <ChevronsRight className="h-5 w-5" /> : <ChevronsLeft className="h-5 w-5" />}
          </button>

          <div className="relative hidden max-w-md flex-1 sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              placeholder="Search orders, customers, medicines…"
              aria-label="Global search"
              className="h-9 w-full rounded-input border border-line bg-bg pl-9 pr-3 text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <select
              aria-label="Active country"
              value={countryCode}
              onChange={(e) => setCountry(e.target.value)}
              className="h-9 rounded-input border border-line bg-surface px-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
            >
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name} ({c.currency})
                </option>
              ))}
            </select>
            <Button variant="ghost" size="sm" aria-label="Notifications" className="relative">
              <Bell className="h-4 w-4" />
            </Button>
            <div className="hidden items-center gap-2 rounded-input border border-line px-2 py-1 lg:flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                AD
              </span>
              <div className="leading-tight">
                <p className="text-sm font-medium">Asha Dias</p>
                <p className="text-xs text-muted">Pharmacist · Mock session</p>
              </div>
              <button
                type="button"
                onClick={() => router.push("/login")}
                aria-label="Log out"
                title="Log out"
                className="ml-1 rounded-input p-2 text-muted hover:bg-rose-50 hover:text-rose-700"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
