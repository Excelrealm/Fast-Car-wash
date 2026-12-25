export const SITE = {
  name: "Fast Car Wash Auto Care",
  shortName: "Fast Car Wash",
  phoneDisplay: "0902 366 2055",
  phoneE164: "+2349023662055",
  whatsappNumber: "2349023662055",
  location: "Lagos, Nigeria",
  serviceModel: "100% mobile doorstep care across Lagos estates",
  coverageNote: "Coverage zones confirmed on booking",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fastcarwashlagos.example"
} as const;

export const HOURS = {
  detailing: "Mon–Sat · Early Bird 4:30–8:00 AM · Late Evening 7:30–10:30 PM",
  detailingNote: "Water access provided at compound",
  other: "24/7 mobile dispatch — open 24 hours"
} as const;

export interface NavItem { label: string; href: string; section: string; badge?: string; }

export const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "/#services", section: "services" },
  { label: "Packages", href: "/#packages", section: "packages" },
  { label: "Checks & Repair", href: "/#checks", section: "checks" },
  { label: "Accessories", href: "/#accessories", section: "accessories" },
  { label: "Car Sales", href: "/#sales", section: "sales", badge: "Soon" }
];


