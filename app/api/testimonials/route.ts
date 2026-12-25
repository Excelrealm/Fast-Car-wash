import { NextResponse } from "next/server";
import { testimonialSchema } from "@/lib/validation";
import { saveLead } from "@/lib/leads";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (!rateLimit(`testimonials:${ip}`, 4, 60_000).ok) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again shortly." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = testimonialSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Please check your review details." },
      { status: 400 }
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({
      ok: true,
      message: "Thanks! Your review has been submitted for approval."
    });
  }

  try {
    await saveLead("testimonials" as never, {
      name: parsed.data.name,
      location: parsed.data.location,
      vehicle: parsed.data.vehicle,
      rating: parsed.data.rating,
      message: parsed.data.message,
      source: "website",
      approved: false,
      featured: false,
      created_at: new Date().toISOString()
    });

    return NextResponse.json({
      ok: true,
      message: "Thanks! Your review has been submitted and will appear once approved."
    });
  } catch {
    return NextResponse.json(
      { error: "Could not submit your review. Please try WhatsApp instead." },
      { status: 500 }
    );
  }
}
