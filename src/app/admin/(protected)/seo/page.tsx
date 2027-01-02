import { SeoManager } from "@/components/admin/SeoManager";
import { createClient } from "@/lib/supabase/server";
import type { SeoMetadata } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminSeoPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("seo_metadata")
    .select("*")
    .order("page_path", { ascending: true });

  return <SeoManager initialEntries={(data || []) as SeoMetadata[]} />;
}
