import { SITE } from "./site";
import {
  calculateBooking,
  formatNaira,
  getVehicleSize,
  type AddonId,
  type PackageId,
  type VehicleSize
} from "./pricing";

export const SLOT_LABELS = {
  early: "Early Bird (4:30–8:00 AM)",
  evening: "Late Evening (7:30–10:30 PM)",
  urgent: "24hr Urgent Mobile Dispatch (checks/vulcanizing/repairs)",
  flexible: "Flexible / advise me"
} as const;
export type SlotKey = keyof typeof SLOT_LABELS;

export function buildWhatsAppUrl(message: string, number = SITE.whatsappNumber) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildBookingMessage(input: {
  vehicleSize: VehicleSize;
  packageId: PackageId;
  addonIds: AddonId[];
  slot: SlotKey;
  name: string;
  phone?: string;
  carModel: string;
  location: string;
  estateAddress: string;
  notes?: string;
}) {
  const calc = calculateBooking(input);
  const vehicle = getVehicleSize(input.vehicleSize);
  const addonsLine = calc.addons.length
    ? calc.addons.map(a => `${a.name} (+${formatNaira(a.price)})`).join(", ")
    : "None";

  return [
    "Hi Fast Car Wash, I'd like to book doorstep service:",
    `• Package: #${calc.package.number} ${calc.package.name}`,
    `• Vehicle: ${vehicle.label}${input.carModel ? ` — ${input.carModel}` : ""}`,
    `• Add-ons: ${addonsLine}`,
    `• Preferred window: ${SLOT_LABELS[input.slot]}`,
    `• City / Area: ${input.location}`,
    `• Exact location: ${input.estateAddress}`,
    input.notes ? `• Gate / multi-car note: ${input.notes}` : null,
    `• Name: ${input.name}`,
    input.phone ? `• Phone: ${input.phone}` : null,
    `Estimated total: ${formatNaira(calc.total)} (₦4,000 minimum call-out; add-ons paired with a core package)`
  ].filter(Boolean).join("\n");
}
