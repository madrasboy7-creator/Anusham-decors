"use client";

import {
  Building2,
  ExternalLink,
  FileText,
  Globe,
  Images,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Package,
  Settings,
  Wrench,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { AdminProfile } from "@/lib/types";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/content", label: "Website Content", icon: FileText },
  { href: "/admin/products", label: "Products & Categories", icon: Package },
  { href: "/admin/services", label: "Services (18)", icon: Wrench },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/clients", label: "Client Logos", icon: Building2 },
  { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquareText },
  { href: "/admin/seo", label: "SEO Metadata", icon: Globe },
  { href: "/admin/settings", label: "Site Settings", icon: Settings },
];

export function AdminShell({
  admin,
  children,
}: {
  admin: AdminProfile;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    const supabase = createClient();
    await supabase.auth.signOut({ scope: "local" });
    router.replace("/admin/login");
    router.refresh();
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#1e211c] text-[#f6f2ea]">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
        <Link
          href="/admin"
          onClick={() => setSidebarOpen(false)}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#f6f2ea]/30 font-display text-lg">
            A
          </span>
          <div className="leading-tight">
            <p className="font-display text-lg leading-none">Anusham Decors</p>
            <p className="mt-0.5 text-[0.62rem] uppercase tracking-[0.18em] text-[#c3b59e]">
              Admin CMS
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="flex h-8 w-8 items-center justify-center rounded-sm border border-white/20 lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5" aria-label="Admin navigation">
        {NAV_ITEMS.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 rounded-sm px-3.5 py-2.5 text-sm transition ${
                active
                  ? "bg-[#f6f2ea] font-medium text-[#21231e]"
                  : "text-[#f6f2ea]/78 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="mb-3 flex items-center justify-between rounded-sm border border-white/15 px-3 py-2 text-xs uppercase tracking-[0.12em] text-[#d8ccb8] transition hover:bg-white/10 hover:text-white"
        >
          View Live Site
          <ExternalLink className="h-3.5 w-3.5" />
        </a>

        <div className="mb-3 truncate px-1 text-xs text-[#f6f2ea]/65">
          {admin.full_name || admin.email || "Administrator"}
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="flex w-full items-center justify-center gap-2 rounded-sm bg-white/10 px-3 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f6f2ea] transition hover:bg-white/18 disabled:opacity-60"
        >
          <LogOut className="h-3.5 w-3.5" />
          {signingOut ? "Signing Out..." : "Sign Out"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#f4f1ea] text-[#21231e]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{sidebarContent}</aside>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-72 max-w-[82vw]">{sidebarContent}</div>
          <button
            type="button"
            aria-label="Dismiss navigation backdrop"
            onClick={() => setSidebarOpen(false)}
            className="flex-1 bg-black/50 backdrop-blur-xs"
          />
        </div>
      ) : null}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#21231e]/10 bg-[#fcfaf6]/95 px-4 backdrop-blur-md md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#21231e]/15 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#776a56]">
              Content Management
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-[#66655d] sm:inline">
              {admin.email}
            </span>
            <span className="rounded-sm bg-[#3f443a]/12 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#3f443a]">
              Admin
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
