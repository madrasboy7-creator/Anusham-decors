/**
 * Promotes an existing Supabase Auth user (looked up by email) to active admin.
 * Requires SUPABASE_URL + SUPABASE_SECRET_KEY in environment (server-side only).
 *
 * Usage:
 *   SUPABASE_SECRET_KEY=... npm run admin:promote -- admin@yourdomain.com
 */
import { createClient } from "@supabase/supabase-js";

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email || !email.includes("@")) {
    console.error("Usage: npm run admin:promote -- <user-email>");
    process.exit(1);
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    console.error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY in environment."
    );
    process.exit(1);
  }

  const supabase = createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: listData, error: listErr } =
    await supabase.auth.admin.listUsers({ perPage: 200 });
  if (listErr) {
    console.error("Failed to list auth users:", listErr.message);
    process.exit(1);
  }

  const user = listData.users.find((u) => u.email?.toLowerCase() === email);
  if (!user) {
    console.error(`No Supabase Auth user found with email: ${email}`);
    console.error(
      "Create the user first in Supabase Dashboard → Authentication → Users."
    );
    process.exit(1);
  }

  const { error: upsertErr } = await supabase.from("profiles").upsert(
    {
      id: user.id,
      email: user.email,
      role: "admin",
      is_active: true,
    },
    { onConflict: "id" }
  );

  if (upsertErr) {
    console.error("Failed to promote profile:", upsertErr.message);
    process.exit(1);
  }

  console.log(`Promoted ${user.email} (${user.id}) to active admin.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
