import { ClientsManager } from "@/components/admin/ClientsManager";
import { createClient } from "@/lib/supabase/server";
import type { ClientLogo } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminClientsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("client_logos")
    .select("*")
    .order("sort_order", { ascending: true });

  return <ClientsManager initialLogos={(data || []) as ClientLogo[]} />;
}
