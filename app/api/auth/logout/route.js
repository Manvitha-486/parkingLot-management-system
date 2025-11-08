import { clearAuthCookie } from "@/utils/auth";
import { NextResponse } from "next/server";

export async function POST() {
  clearAuthCookie();
  return NextResponse.json({ ok: true, message: "Logged out" });
}
