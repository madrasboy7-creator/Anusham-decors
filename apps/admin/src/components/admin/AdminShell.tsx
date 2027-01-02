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
  { href: "/", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/content", label: "Website Content", icon: FileText },
  { href: "/products", label: "Products & Categories", icon: Package },
  { href: "/services", label: "Services (18)", icon: Wrench },
  { href: "/gallery", label: "Gallery", icon: Images },
  { href: "/clients", label: "Client Logos", icon: Building2 },
  { href: "/enquiries", label: "Enquiries", icon: MessageSquareText },
  { href: "/seo", label: "SEO Metadata", icon: Globe },
  { href: "/settings", label: "Site Settings", icon: Settings },
];

const PUBLIC_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://anushamdecors.vercel.app";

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
    router.replace("/login");
    router.refresh();
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#336109] text-white">
      <div className="flex items-center justify-between border-b border-white/15 px-4 py-4">
        <Link
          href="/"
          onClick={() => setSidebarOpen(false)}
          className="flex min-w-0 flex-col gap-1"
        >
          <img
            src="/images/brand/anusham-logo-official.png"
            alt="Anusham Decors"
            className="h-9 w-auto max-w-[192px] object-contain object-left"
          />
          <span className="pl-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#b3d38e]">
            Admin Panel
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-white/25 text-white lg:hidden"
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
                  ? "bg-white font-semibold text-[#326009] shadow-sm"
                  : "text-white/85 hover:bg-[#4c6a24] hover:text-white"
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  active ? "text-[#326009]" : "text-[#b3d38e]"
                }`}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/15 p-4">
        <a
          href={PUBLIC_SITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-3 flex items-center justify-between rounded-sm border border-[#cf9b63]/50 bg-[#214006]/40 px-3 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#f8f7f0] transition hover:border-[#cf9b63] hover:bg-[#214006]/70"
        >
          View Live Site
          <ExternalLink className="h-3.5 w-3.5 text-[#cf9b63]" />
        </a>

        <div className="mb-3 truncate px-1 text-xs text-[#b3d38e]">
          {admin.full_name || admin.email || "Administrator"}
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="flex w-full items-center justify-center gap-2 rounded-sm bg-white/12 px-3 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-white/22 disabled:opacity-60"
        >
          <LogOut className="h-3.5 w-3.5" />
          {signingOut ? "Signing Out..." : "Sign Out"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#f8f7f0] text-[#1f2817]">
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
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#326009]/12 bg-white/95 px-4 backdrop-blur-md md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#326009]/20 text-[#326009] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="h-2 w-2 rounded-full bg-[#9dc333]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4c6a24]">
              Content Management
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-[#56614a] sm:inline">
              {admin.email}
            </span>
            <span className="rounded-sm bg-[#326009]/10 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#326009]">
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
