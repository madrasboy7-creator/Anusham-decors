import {
  ArrowRight,
  Building2,
  Images,
  MessageSquareText,
  Package,
  Sparkles,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { EnquiryRecord } from "@/lib/types";

export const dynamic = "force-dynamic";

const STATUS_BADGE: Record<string, string> = {
  new: "bg-[#3f443a] text-[#f6f2ea]",
  in_progress: "bg-[#dfd5c5] text-[#21231e]",
  completed: "bg-[#dde6d6] text-[#24321e]",
  archived: "bg-[#e7e5df] text-[#66655d]",
};

export default async function AdminOverviewPage() {
  const supabase = await createClient();

  const [
    categoriesRes,
    productsRes,
    servicesRes,
    galleryRes,
    clientsRes,
    enquiriesRes,
    newEnquiriesRes,
    recentEnquiriesRes,
  ] = await Promise.all([
    supabase.from("product_categories").select("id", { count: "exact", head: true }),
    supabase.from("products").select("id", { count: "exact", head: true }),
    supabase.from("services").select("id", { count: "exact", head: true }),
    supabase.from("gallery_items").select("id", { count: "exact", head: true }),
    supabase.from("client_logos").select("id", { count: "exact", head: true }),
    supabase.from("enquiries").select("id", { count: "exact", head: true }),
    supabase
      .from("enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "new"),
    supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(6),
  ]);

  const stats = [
    {
      label: "Product Categories",
      value: categoriesRes.count ?? 0,
      href: "/admin/products",
      icon: Package,
    },
    {
      label: "Product Photographs",
      value: productsRes.count ?? 0,
      href: "/admin/products",
      icon: Sparkles,
    },
    {
      label: "Services",
      value: servicesRes.count ?? 0,
      href: "/admin/services",
      icon: Wrench,
    },
    {
      label: "Gallery Images",
      value: galleryRes.count ?? 0,
      href: "/admin/gallery",
      icon: Images,
    },
    {
      label: "Client Logos",
      value: clientsRes.count ?? 0,
      href: "/admin/clients",
      icon: Building2,
    },
    {
      label: "Total Enquiries",
      value: enquiriesRes.count ?? 0,
      sub: `${newEnquiriesRes.count ?? 0} new`,
      href: "/admin/enquiries",
      icon: MessageSquareText,
    },
  ];

  const recentEnquiries = (recentEnquiriesRes.data || []) as EnquiryRecord[];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#847763]">
            Dashboard Overview
          </p>
          <h1 className="mt-1 font-display text-4xl font-normal text-[#21231e]">
            Anusham Decors CMS
          </h1>
          <p className="mt-1 text-sm text-[#66655d]">
            Live database counts and recent customer enquiries from Supabase.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/admin/products"
            className="rounded-sm bg-[#3f443a] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f6f2ea] transition hover:bg-[#262922]"
          >
            Manage Products
          </Link>
          <Link
            href="/admin/enquiries"
            className="rounded-sm border border-[#21231e]/20 bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#21231e] transition hover:border-[#3f443a]"
          >
            View Enquiries
          </Link>
        </div>
      </div>

      {/* Real Database Statistics Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group rounded-sm border border-[#21231e]/10 bg-[#fcfaf6] p-6 transition hover:border-[#3f443a]/35 hover:shadow-[0_12px_30px_rgba(33,35,30,0.06)]"
            >
              <div className="flex items-start justify-between">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#66655d]">
                  {stat.label}
                </p>
                <Icon className="h-4 w-4 text-[#8f826d] transition group-hover:text-[#3f443a]" />
              </div>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-display text-5xl font-normal text-[#21231e]">
                  {stat.value}
                </span>
                {stat.sub ? (
                  <span className="rounded-sm bg-[#3f443a] px-2 py-0.5 text-[0.68rem] font-medium uppercase tracking-[0.1em] text-[#f6f2ea]">
                    {stat.sub}
                  </span>
                ) : null}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Enquiries */}
      <section className="rounded-sm border border-[#21231e]/10 bg-[#fcfaf6]">
        <div className="flex items-center justify-between border-b border-[#21231e]/10 px-6 py-4">
          <div>
            <h2 className="font-display text-2xl text-[#21231e]">
              Recent Enquiries
            </h2>
            <p className="text-xs text-[#66655d]">
              Latest customer submissions stored privately in Supabase.
            </p>
          </div>
          <Link
            href="/admin/enquiries"
            className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#3f443a] hover:text-[#21231e]"
          >
            All Enquiries
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentEnquiries.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#66655d]">
            No enquiries have been submitted yet. New enquiries from the public Contact page will appear here immediately.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#21231e]/10 bg-[#f6f2ea] text-[0.68rem] uppercase tracking-[0.15em] text-[#66655d]">
                <tr>
                  <th className="px-6 py-3 font-medium">Customer</th>
                  <th className="px-6 py-3 font-medium">Phone</th>
                  <th className="px-6 py-3 font-medium">Product / Service</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#21231e]/8">
                {recentEnquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-[#f6f2ea]/50">
                    <td className="px-6 py-3.5 font-medium text-[#21231e]">
                      {enq.full_name}
                    </td>
                    <td className="px-6 py-3.5 text-[#5c5d55]">{enq.phone}</td>
                    <td className="px-6 py-3.5 text-[#21231e]">
                      {enq.product_service}
                    </td>
                    <td className="px-6 py-3.5">
                      <span
                        className={`inline-block rounded-sm px-2.5 py-0.5 text-[0.68rem] font-medium uppercase tracking-[0.1em] ${
                          STATUS_BADGE[enq.status] || STATUS_BADGE.new
                        }`}
                      >
                        {enq.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-3.5 text-xs text-[#66655d]">
                      {new Date(enq.created_at).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
