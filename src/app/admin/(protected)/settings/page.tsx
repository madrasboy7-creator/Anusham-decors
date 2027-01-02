import { SettingsManager } from "@/components/admin/SettingsManager";
import { createClient } from "@/lib/supabase/server";
import type { SiteSettings } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("site_settings")
    .select("*")
    .eq("singleton_key", "default")
    .maybeSingle();

  if (!data) {
    return (
      <div className="rounded-sm border border-[#9d3326]/30 bg-[#fcfaf6] p-6 text-sm text-[#7f2318]">
        Site settings record is missing. Run database seeding first.
      </div>
    );
  }

  return <SettingsManager initialSettings={data as SiteSettings} />;
}
