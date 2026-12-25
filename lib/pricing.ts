export type VehicleSize = "sedan" | "mid" | "full";
export type PackageId = "essential" | "cabin" | "gloss" | "signature";
export type AddonId = "boot" | "engine" | "trim";

export interface VehicleSizeDef { id: VehicleSize; label: string; }
export const VEHICLE_SIZES: VehicleSizeDef[] = [
  { id: "sedan", label: "Sedan" },
  { id: "mid", label: "Mid-SUV" },
  { id: "full", label: "Full SUV" }
];

export interface PackageDef {
  id: PackageId; number: 1 | 2 | 3 | 4; name: string; description: string;
  features: string[]; popular?: boolean; prices: Record<VehicleSize, number>;
}

export const PACKAGES: PackageDef[] = [
  {
    id: "essential", number: 1, name: "Essential Exterior Wash",
    description: "Scratch-free exterior clean for the daily commute.",
    features: ["Scratch-free hand body wash", "Deep wheel & tire scrub", "Full door jamb & sill wipe-down", "Spot-free microfiber dry"],
    prices: { sedan: 4000, mid: 5500, full: 6500 }
  },
  {
    id: "cabin", number: 3, name: "Executive Cabin Refresh (Interior Care)",
    description: "Reset the interior after a long week in traffic.",
    features: ["Dashboard & console conditioning", "Floor mat wash & carpet sweep", "AC vent brush dusting", "Steering wheel & seat detailing"],
    prices: { sedan: 5000, mid: 6800, full: 8000 }
  },
  {
    id: "gloss", number: 2, name: "Showroom Gloss Exterior (Wash + Tyre Shine)",
    description: "Essential wash plus a sharper tire finish.",
    features: ["Everything in Essential Exterior Wash", "4-tire satin shine conditioning", "Non-sling black finish"],
    prices: { sedan: 6000, mid: 8000, full: 9500 }
  },
  {
    id: "signature", number: 4, name: "Signature Full-Car Care",
    description: "Complete exterior gloss plus full cabin refresh.",
    features: ["Complete Showroom Gloss Exterior", "Full Executive Cabin Refresh", "Bundled saving applied"],
    popular: true, prices: { sedan: 9000, mid: 12000, full: 14500 }
  }
];

export interface AddonDef { id: AddonId; name: string; description: string; prices: Record<VehicleSize, number>; }
export const ADDONS: AddonDef[] = [
  { id: "boot", name: "Boot / Trunk Detail", description: "Full cargo compartment clean, floor liner scrub, spare-tire well wipe-down & trim conditioning.", prices: { sedan: 1500, mid: 2000, full: 2500 } },
  { id: "engine", name: "Engine Bay Surface Care", description: "Safe under-hood dust & grime removal, degreasing wipe-down & satin dressing on plastic engine covers.", prices: { sedan: 3000, mid: 4000, full: 4800 } },
  { id: "trim", name: "Exterior Trim & Bumper Restoration", description: "Restores sun-faded black exterior plastics, bumper moldings & wiper cowls to a rich factory finish.", prices: { sedan: 1500, mid: 2000, full: 2500 } }
];

export function formatNaira(v: number) { return `₦${v.toLocaleString("en-US")}`; }
export function getPackage(id: PackageId) { const p = PACKAGES.find(x => x.id === id); if (!p) throw new Error(`Unknown package: ${id}`); return p; }
export function getAddon(id: AddonId) { const a = ADDONS.find(x => x.id === id); if (!a) throw new Error(`Unknown add-on: ${id}`); return a; }
export function getVehicleSize(id: VehicleSize) { const s = VEHICLE_SIZES.find(x => x.id === id); if (!s) throw new Error(`Unknown vehicle size: ${id}`); return s; }

export interface BookingSelection { vehicleSize: VehicleSize; packageId: PackageId; addonIds: AddonId[]; }

export function calculateBooking(selection: BookingSelection) {
  const pkg = getPackage(selection.packageId);
  const base = pkg.prices[selection.vehicleSize];
  const addons = selection.addonIds.map(id => { const a = getAddon(id); return { ...a, price: a.prices[selection.vehicleSize] }; });
  const addonsTotal = addons.reduce((s, a) => s + a.price, 0);
  const savings = selection.packageId === "signature"
    ? Math.max(0, getPackage("cabin").prices[selection.vehicleSize] + getPackage("gloss").prices[selection.vehicleSize] - base)
    : 0;
  return { package: pkg, base, addons, addonsTotal, savings, total: base + addonsTotal };
}
