import { ServicesManager } from "@/components/admin/ServicesManager";
import { createClient } from "@/lib/supabase/server";
import type { ServiceOffering } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("services")
    .select("*")
    .order("sort_order", { ascending: true });

  return <ServicesManager initialServices={(data || []) as ServiceOffering[]} />;
}
