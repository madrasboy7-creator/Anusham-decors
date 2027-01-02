import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { AdminProfile } from "@/lib/types";

/**
 * Checks the currently authenticated user against Supabase Auth (getUser verifies
 * token revocation server-side) AND checks active admin role in public.profiles.
 * Returns null if unauthenticated or not an active admin.
 */
export async function getCurrentAdmin(): Promise<AdminProfile | null> {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) return null;

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, email, full_name, role, is_active")
    .eq("id", user.id)
    .single();

  if (profileError || !profile) return null;
  if (profile.role !== "admin" || !profile.is_active) return null;

  return profile as AdminProfile;
}

/**
 * Server Component guard: redirects unauthenticated or non-admin users to login.
 */
export async function requireAdminPage(): Promise<AdminProfile> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect("/admin/login?error=unauthorized");
  }
  return admin;
}

/**
 * Server Action / API guard: throws explicit error when caller is not an active admin.
 */
export async function assertAdminAction(): Promise<{
  admin: AdminProfile;
  supabase: Awaited<ReturnType<typeof createClient>>;
}> {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Authentication required. Please sign in again.");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, email, full_name, role, is_active")
    .eq("id", user.id)
    .single();

  if (profileError || !profile || profile.role !== "admin" || !profile.is_active) {
    throw new Error("Administrator access is required for this action.");
  }

  return { admin: profile as AdminProfile, supabase };
}
