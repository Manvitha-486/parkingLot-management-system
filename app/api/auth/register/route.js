import connectDB from "@/lib/db";
import User from "@/models/user";
import { hashPassword } from "@/utils/auth";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();
    if (!name || !email || !password)
      return NextResponse.json({ error: "All fields required" }, { status: 400 });

    await connectDB();
    const exists = await User.findOne({ email });
    if (exists)
      return NextResponse.json({ error: "Email already exists" }, { status: 409 });

    const hashed = await hashPassword(password);
    await User.create({ name, email, password: hashed });
    return NextResponse.json({ ok: true, message: "User registered successfully" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
