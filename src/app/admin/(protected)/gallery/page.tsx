import { GalleryManager } from "@/components/admin/GalleryManager";
import { createClient } from "@/lib/supabase/server";
import type { GalleryItem } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("gallery_items")
    .select("*")
    .order("collection", { ascending: true })
    .order("sort_order", { ascending: true });

  return <GalleryManager initialItems={(data || []) as GalleryItem[]} />;
}
