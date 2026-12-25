export type LeadTable = "waitlist_leads" | "booking_leads";

export async function saveLead(table: LeadTable, payload: Record<string, unknown>) {
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (url && key) {
    const res = await fetch(`${url}/rest/v1/${table}`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify(payload),
      cache: "no-store"
    });

    if (!res.ok) {
      const d = await res.text().catch(() => "");
      throw new Error(`Supabase insert failed (${res.status}): ${d}`);
    }
    return;
  }

  console.info(`[lead:${table}]`, JSON.stringify(payload));
}
