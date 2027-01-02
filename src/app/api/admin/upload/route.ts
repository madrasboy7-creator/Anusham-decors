import { NextResponse } from "next/server";
import { assertAdminAction } from "@/lib/auth";
import { generateMediaPath, isValidImageMagicBytes } from "@/lib/media";
import { MEDIA_BUCKET } from "@/lib/supabase/config";
import { validateImageUpload } from "@/lib/validation";

const ALLOWED_FOLDERS = new Set([
  "products",
  "categories",
  "services",
  "gallery",
  "clients",
  "sections",
  "brand",
  "seo",
]);

export async function POST(request: Request) {
  let supabase: Awaited<ReturnType<typeof assertAdminAction>>["supabase"];
  try {
    const auth = await assertAdminAction();
    supabase = auth.supabase;
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unauthorized";
    const status = message.includes("Authentication") ? 401 : 403;
    return NextResponse.json({ error: message }, { status });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const rawFolder = String(formData.get("folder") || "gallery").toLowerCase();
    const folder = ALLOWED_FOLDERS.has(rawFolder) ? rawFolder : "gallery";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    const validationError = validateImageUpload({
      type: file.type,
      size: file.size,
      name: file.name,
    });
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const buffer = new Uint8Array(await file.arrayBuffer());
    if (!isValidImageMagicBytes(buffer, file.type)) {
      return NextResponse.json(
        { error: "File content does not match a valid image format." },
        { status: 400 }
      );
    }

    const path = generateMediaPath(folder, file.type);
    const { error: uploadError } = await supabase.storage
      .from(MEDIA_BUCKET)
      .upload(path, buffer, {
        contentType: file.type,
        cacheControl: "31536000",
        upsert: false,
      });

    if (uploadError) {
      console.error("[api/admin/upload]", uploadError.message);
      return NextResponse.json(
        { error: `Upload failed: ${uploadError.message}` },
        { status: 500 }
      );
    }

    const { data: publicData } = supabase.storage
      .from(MEDIA_BUCKET)
      .getPublicUrl(path);

    return NextResponse.json(
      { url: publicData.publicUrl, path },
      { status: 201, headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (err) {
    console.error("[api/admin/upload] Unexpected:", err);
    return NextResponse.json(
      { error: "Image upload failed due to a server error." },
      { status: 500 }
    );
  }
}
