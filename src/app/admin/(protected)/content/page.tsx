import { ContentManager } from "@/components/admin/ContentManager";
import { createClient } from "@/lib/supabase/server";
import type { PageSection, Principle, ServiceRegion } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  const supabase = await createClient();
  const [sectionsRes, principlesRes, regionsRes] = await Promise.all([
    supabase
      .from("page_sections")
      .select("*")
      .order("page_slug", { ascending: true })
      .order("sort_order", { ascending: true }),
    supabase
      .from("principles")
      .select("*")
      .order("sort_order", { ascending: true }),
    supabase
      .from("service_regions")
      .select("*")
      .order("sort_order", { ascending: true }),
  ]);

  return (
    <ContentManager
      initialSections={(sectionsRes.data || []) as PageSection[]}
      initialPrinciples={(principlesRes.data || []) as Principle[]}
      initialRegions={(regionsRes.data || []) as ServiceRegion[]}
    />
  );
}
