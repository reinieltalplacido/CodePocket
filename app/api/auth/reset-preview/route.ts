import { NextRequest, NextResponse } from "next/server";
import { consumeDevResetPreview } from "@/lib/dev-reset-preview";

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV === "production" || process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

  const email = request.nextUrl.searchParams.get("email");
  if (!email) {
    return NextResponse.json({ previewUrl: null });
  }

  const previewUrl = consumeDevResetPreview(email);
  return NextResponse.json({ previewUrl });
}
