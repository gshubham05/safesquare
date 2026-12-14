import { NextResponse } from "next/server";

// Validates and accepts leads. Replace the console.log with MongoDB / email / WhatsApp API when the backend is added.
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    if (name.length < 2 || !/^[6-9]\d{9}$/.test(phone)) {
      return NextResponse.json({ ok: false, error: "Invalid details" }, { status: 400 });
    }
    console.log("[lead]", { ...body, name, phone, at: new Date().toISOString() });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
