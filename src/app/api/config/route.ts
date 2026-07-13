import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({
    app: "Clamps Ops",
    supabase: {
      hasPublishableKey: Boolean(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
      hasSecretKey: Boolean(process.env.SUPABASE_SECRET_KEY),
      hasUrl: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
    },
  });
}
