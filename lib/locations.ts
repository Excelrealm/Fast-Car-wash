export interface LocationOption {
  name: string;
  zone: "Island" | "Mainland";
}

// Curated Lagos areas/estates for fast autocomplete.
// Refine or expand once final coverage zones are confirmed.
export const LAGOS_LOCATIONS: LocationOption[] = [
  { name: "Lekki Phase 1", zone: "Island" },
  { name: "Lekki Phase 2", zone: "Island" },
  { name: "Ikate Elegushi", zone: "Island" },
  { name: "Chevron Drive", zone: "Island" },
  { name: "Ajah", zone: "Island" },
  { name: "Sangotedo", zone: "Island" },
  { name: "Awoyaya", zone: "Island" },
  { name: "Victoria Island (VI)", zone: "Island" },
  { name: "Oniru", zone: "Island" },
  { name: "Ikoyi", zone: "Island" },
  { name: "Banana Island", zone: "Island" },
  { name: "Osborne Foreshore", zone: "Island" },
  { name: "Parkview Estate", zone: "Island" },
  { name: "Lekki Gardens", zone: "Island" },
  { name: "Ikoyi Crescent", zone: "Island" },

  { name: "Ikeja GRA", zone: "Mainland" },
  { name: "Ikeja", zone: "Mainland" },
  { name: "Maryland", zone: "Mainland" },
  { name: "Yaba", zone: "Mainland" },
  { name: "Surulere", zone: "Mainland" },
  { name: "Gbagada", zone: "Mainland" },
  { name: "Magodo Phase 1", zone: "Mainland" },
  { name: "Magodo Phase 2", zone: "Mainland" },
  { name: "Ojodu Berger", zone: "Mainland" },
  { name: "Omole Phase 1", zone: "Mainland" },
  { name: "Omole Phase 2", zone: "Mainland" },
  { name: "Ilupeju", zone: "Mainland" },
  { name: "Oshodi", zone: "Mainland" },
  { name: "Isolo", zone: "Mainland" },
  { name: "Festac Town", zone: "Mainland" },
  { name: "Amuwo Odofin", zone: "Mainland" },
  { name: "Apapa", zone: "Mainland" },
  { name: "Ago Palace Way", zone: "Mainland" },
  { name: "Ogudu GRA", zone: "Mainland" },
  { name: "Ketu", zone: "Mainland" },
  { name: "Anthony Village", zone: "Mainland" },
  { name: "Mushin", zone: "Mainland" },
  { name: "Agege", zone: "Mainland" },
  { name: "Egbeda", zone: "Mainland" },
  { name: "Alagbado", zone: "Mainland" }
];

export function searchLocations(query: string, limit = 8): LocationOption[] {
  const q = query.trim().toLowerCase();

  if (!q) return LAGOS_LOCATIONS.slice(0, limit);

  return LAGOS_LOCATIONS
    .map((loc) => {
      const name = loc.name.toLowerCase();
      let score = 0;
      if (name.startsWith(q)) score = 3;
      else if (name.split(/\s+/).some((word) => word.startsWith(q))) score = 2;
      else if (name.includes(q)) score = 1;
      return { loc, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.loc.name.localeCompare(b.loc.name))
    .slice(0, limit)
    .map((item) => item.loc);
}
