import { NextResponse } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabase = createPublicClient();
    const { error } = await supabase
      .from("site_settings")
      .select("id")
      .limit(1);

    if (error) {
      return NextResponse.json(
        { status: "degraded", database: "error" },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { status: "ok", database: "connected" },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { status: "error", database: "unreachable" },
      { status: 503 }
    );
  }
}
