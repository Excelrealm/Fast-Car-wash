import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/validation";
import { calculateBooking } from "@/lib/pricing";
import { saveLead } from "@/lib/leads";
import { rateLimit } from "@/lib/rate-limit";
import { buildBookingMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (!rateLimit(`bookings:${ip}`, 6, 60_000).ok) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = bookingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Please check your booking details." }, { status: 400 });
  }

  const calc = calculateBooking(parsed.data);

  const record = {
    name: parsed.data.name,
    phone: parsed.data.phone,
    car_model: parsed.data.carModel,
    location: parsed.data.location,
    notes: parsed.data.notes,
    vehicle_size: parsed.data.vehicleSize,
    package_id: parsed.data.packageId,
    addon_ids: parsed.data.addonIds,
    slot: parsed.data.slot,
    total: calc.total,
    currency: "NGN",
    source: "website-doorstep-booking",
    created_at: new Date().toISOString()
  };

  try {
    await saveLead("booking_leads", record);
  } catch (error) {
    console.error("Booking lead save failed:", error);
  }

  const whatsappUrl = buildWhatsAppUrl(buildBookingMessage(parsed.data));

  return NextResponse.json({ ok: true, total: calc.total, whatsappUrl });
}
