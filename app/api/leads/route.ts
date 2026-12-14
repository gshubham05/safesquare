import { NextResponse } from "next/server";
import { saveLead } from "@/lib/store";

const KINDS = ["callback", "site-visit", "sell-land"];
const clip = (v: unknown, n = 120) => (typeof v === "string" ? v.trim().slice(0, n) : undefined);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = clip(body.name, 80) || "";
    const phone = clip(body.phone, 10) || "";
    const kind = clip(body.kind, 20) || "";
    if (name.length < 2 || !/^[6-9]\d{9}$/.test(phone) || !KINDS.includes(kind)) {
      return NextResponse.json({ ok: false, error: "Invalid details" }, { status: 400 });
    }
    await saveLead({
      kind, name, phone,
      propertyTitle: clip(body.propertyTitle),
      time: clip(body.time),
      interest: clip(body.interest),
      location: clip(body.location),
      area: clip(body.area),
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[lead] failed", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
