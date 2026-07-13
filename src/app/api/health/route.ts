import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    name: "Clamps Ops",
    status: "ok",
    checkedAt: new Date().toISOString(),
  });
}
