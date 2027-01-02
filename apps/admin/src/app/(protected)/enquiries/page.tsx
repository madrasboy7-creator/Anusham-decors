import { EnquiriesManager } from "@/components/admin/EnquiriesManager";
import { createClient } from "@/lib/supabase/server";
import type { EnquiryRecord } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const supabase = await createClient();
  const [enqRes, settingsRes] = await Promise.all([
    supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("site_settings")
      .select("whatsapp_number")
      .eq("singleton_key", "default")
      .maybeSingle(),
  ]);

  return (
    <EnquiriesManager
      initialEnquiries={(enqRes.data || []) as EnquiryRecord[]}
      whatsappNumber={settingsRes.data?.whatsapp_number || "919629444441"}
    />
  );
}
