export interface Accessory { id: string; name: string; description: string; icon: string; }
export const ACCESSORIES: Accessory[] = [
  { id: "microfiber", name: "Microfiber Care Kit", description: "Safe wash and dry essentials for between detailing visits.", icon: "🧽" },
  { id: "mats", name: "All-Weather Floor Mats", description: "Easy-clean protection against Lagos dust, rain and daily traffic.", icon: "🧼" },
  { id: "mount", name: "Phone Mount & Charger", description: "Keep navigation and calls stable on long commutes.", icon: "🔌" },
  { id: "led", name: "LED Interior Lighting", description: "Cleaner cabin visibility for early mornings and late pickups.", icon: "💡" },
  { id: "boot", name: "Boot Organizer", description: "Keep tools, cables and daily essentials from sliding around.", icon: "🧰" },
  { id: "trim", name: "Trim & Touch-Up Care", description: "Simple upkeep for faded exterior trim and small scuffs.", icon: "✨" }
];
