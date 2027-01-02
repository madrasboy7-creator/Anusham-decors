import { ProductsManager } from "@/components/admin/ProductsManager";
import { createClient } from "@/lib/supabase/server";
import type { ProductCategory, ProductItem } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const supabase = await createClient();
  const [catRes, prodRes] = await Promise.all([
    supabase
      .from("product_categories")
      .select("*")
      .order("sort_order", { ascending: true }),
    supabase
      .from("products")
      .select("*")
      .order("sort_order", { ascending: true }),
  ]);

  return (
    <ProductsManager
      initialCategories={(catRes.data || []) as ProductCategory[]}
      initialProducts={(prodRes.data || []) as ProductItem[]}
    />
  );
}
