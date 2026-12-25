import { z } from "zod";

const nigerianPhoneRegex = /^(?:\+?234|0)[789][01]\d{8}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const genericPhoneRegex = /^\+?[0-9][0-9\s-]{6,18}$/;

export function normalizeNigerianPhone(input: string) {
  const digits = input.replace(/[\s-]/g, "");
  if (digits.startsWith("+234")) return digits;
  if (digits.startsWith("234")) return `+${digits}`;
  if (digits.startsWith("0")) return `+234${digits.slice(1)}`;
  return digits;
}

export const waitlistSchema = z
  .object({
    contact: z.string().trim().min(5).max(120),
    website: z.string().max(200).optional().default("")
  })
  .superRefine((data, ctx) => {
    const digits = data.contact.replace(/[\s-]/g, "");
    const isPhone = nigerianPhoneRegex.test(digits);
    const isEmail = emailRegex.test(data.contact);

    if (!isPhone && !isEmail) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Enter a valid Nigerian WhatsApp number or email.",
        path: ["contact"]
      });
    }
  })
  .transform((data) => {
    const digits = data.contact.replace(/[\s-]/g, "");
    const isPhone = nigerianPhoneRegex.test(digits);

    return {
      contact: isPhone ? normalizeNigerianPhone(data.contact) : data.contact.toLowerCase(),
      contactType: isPhone ? ("phone" as const) : ("email" as const),
      website: data.website ?? ""
    };
  });

export const bookingSchema = z.object({
  vehicleSize: z.enum(["sedan", "mid", "full"]),
  packageId: z.enum(["essential", "cabin", "gloss", "signature"]),
  addonIds: z.array(z.enum(["boot", "engine", "trim"])).max(3).default([]),
  slot: z.enum(["early", "evening", "urgent", "flexible"]),
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(genericPhoneRegex, "Enter a valid phone number"),
  carModel: z.string().trim().min(2).max(80),
  location: z.string().trim().min(2).max(120),
  estateAddress: z.string().trim().min(3, "Enter exact location").max(200),
  notes: z.string().trim().max(300).optional().default("")
});

export const testimonialSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(60),
  location: z.string().trim().min(2, "Enter your estate or area").max(80),
  vehicle: z.string().trim().max(60).optional().default(""),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  message: z.string().trim().min(12, "Tell us a little more about your experience").max(500),
  website: z.string().max(200).optional().default("")
});
