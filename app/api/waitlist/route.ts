import { NextResponse } from "next/server";
import { waitlistSchema } from "@/lib/validation";
import { saveLead } from "@/lib/leads";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (!rateLimit(`waitlist:${ip}`, 5, 60_000).ok) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = waitlistSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Enter a valid Nigerian WhatsApp number or email." },
      { status: 400 }
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true, message: "You're on the early-access list." });
  }

  try {
    await saveLead("waitlist_leads", {
      contact: parsed.data.contact,
      contact_type: parsed.data.contactType,
      source: "car-sales-waitlist",
      created_at: new Date().toISOString()
    });
    return NextResponse.json({ ok: true, message: "You're on the early-access list. We'll be in touch." });
  } catch {
    return NextResponse.json({ error: "Could not save your request. Please try WhatsApp instead." }, { status: 500 });
  }
}
