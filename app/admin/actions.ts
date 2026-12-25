"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    redirect("/admin/login?error=missing");
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect("/admin/login?error=invalid");
  }

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (adminEmail && email.toLowerCase() !== adminEmail) {
    await supabase.auth.signOut();
    redirect("/admin/login?error=unauthorized");
  }

  redirect("/admin");
}

export async function logoutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function updateLeadStatusAction(formData: FormData) {
  const supabaseAuth = await createSupabaseServerClient();
  const { data: { user } } = await supabaseAuth.auth.getUser();
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

  if (!user || (adminEmail && user.email?.toLowerCase() !== adminEmail)) {
    redirect("/admin/login");
  }

  const table = String(formData.get("table") ?? "");
  const id = Number(formData.get("id"));
  const status = String(formData.get("status") ?? "");

  const allowedTables = ["booking_leads", "waitlist_leads"] as const;
  const allowedStatuses = ["new", "contacted", "confirmed", "completed", "lost"] as const;

  if (
    !allowedTables.includes(table as (typeof allowedTables)[number]) ||
    !Number.isInteger(id) ||
    id <= 0 ||
    !allowedStatuses.includes(status as (typeof allowedStatuses)[number])
  ) {
    throw new Error("Invalid update payload");
  }

  const admin = createSupabaseAdminClient();
  const { error } = await admin.from(table).update({ status }).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin");
}
