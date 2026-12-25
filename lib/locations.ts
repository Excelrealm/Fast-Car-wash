export const LAGOS_CITIES = [
  // Island / Lekki corridor
  "Lekki Phase 1",
  "Lekki Phase 2",
  "Ikate Elegushi",
  "Osapa London",
  "Agungi",
  "Idado",
  "Igbo Efon",
  "Chevron Drive",
  "VGC (Victoria Garden City)",
  "Ajah",
  "Badore",
  "Sangotedo",
  "Awoyaya",
  "Bogije",
  "Ibeju-Lekki",
  "Victoria Island",
  "Oniru",
  "Ikoyi",
  "Banana Island",
  "Osborne Foreshore",
  "Parkview Estate",

  // Mainland
  "Ikeja GRA",
  "Ikeja",
  "Maryland",
  "Ojota",
  "Ogudu GRA",
  "Ketu",
  "Anthony Village",
  "Gbagada",
  "Yaba",
  "Surulere",
  "Ilupeju",
  "Oshodi",
  "Isolo",
  "Magodo Phase 1",
  "Magodo Phase 2",
  "Ojodu Berger",
  "Omole Phase 1",
  "Omole Phase 2",
  "Festac Town",
  "Amuwo Odofin",
  "Apapa",
  "Mushin",
  "Agege",
  "Ipaja",
  "Egbeda",
  "Alagbado",
  "Ikorodu"
] as const;

export function filterLagosCities(query: string, limit = 10): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return LAGOS_CITIES.slice(0, limit);

  const tokens = q.split(/\s+/).filter(Boolean);

  return LAGOS_CITIES
    .map((city) => {
      const c = city.toLowerCase();
      let score = 0;
      if (c === q) score = 100;
      else if (c.startsWith(q)) score = 80;
      else if (tokens.every((t) => c.includes(t))) score = 60;
      else if (c.includes(q)) score = 40;
      return { city, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.city.localeCompare(b.city))
    .slice(0, limit)
    .map((x) => x.city);
}

export function isKnownLagosCity(value: string): boolean {
  return LAGOS_CITIES.some((c) => c.toLowerCase() === value.trim().toLowerCase());
}
