import { revalidatePath } from "next/cache";

/**
 * Revalidates the Admin CMS routes. The standalone public website (apps/web)
 * reads live published content directly from Supabase with force-dynamic rendering,
 * so every database update is immediately reflected without redeployment.
 */
export function revalidatePublicSite() {
  revalidatePath("/", "layout");
}
