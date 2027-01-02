import { NextResponse } from "next/server";
import { assertAdminAction } from "@/lib/auth";
import { enquiriesToCsv } from "@/lib/csv";
import type { EnquiryRecord } from "@/lib/types";

const VALID_STATUSES = new Set(["new", "in_progress", "completed", "archived"]);

export async function GET(request: Request) {
  let supabase: Awaited<ReturnType<typeof assertAdminAction>>["supabase"];
  try {
    const auth = await assertAdminAction();
    supabase = auth.supabase;
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unauthorized";
    const status = message.includes("Authentication") ? 401 : 403;
    return NextResponse.json({ error: message }, { status });
  }

  const { searchParams } = new URL(request.url);
  const statusFilter = searchParams.get("status");

  let query = supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (statusFilter && VALID_STATUSES.has(statusFilter)) {
    query = query.eq("status", statusFilter);
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const csv = enquiriesToCsv((data || []) as EnquiryRecord[]);
  const stamp = new Date().toISOString().slice(0, 10);

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="anusham-decors-enquiries-${stamp}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}
