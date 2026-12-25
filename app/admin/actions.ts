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

async function assertAdmin() {
  const supabaseAuth = await createSupabaseServerClient();
  const { data: { user } } = await supabaseAuth.auth.getUser();
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

  if (!user || (adminEmail && user.email?.toLowerCase() !== adminEmail)) {
    redirect("/admin/login");
  }
}

export async function updateLeadStatusAction(formData: FormData) {
  await assertAdmin();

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

export async function moderateTestimonialAction(formData: FormData) {
  await assertAdmin();

  const id = Number(formData.get("id"));
  const action = String(formData.get("action") ?? "");
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid testimonial id");
  }

  const admin = createSupabaseAdminClient();

  if (action === "approve") {
    const { error } = await admin.from("testimonials").update({ approved: true }).eq("id", id);
    if (error) throw new Error(error.message);
  } else if (action === "unapprove") {
    const { error } = await admin.from("testimonials").update({ approved: false, featured: false }).eq("id", id);
    if (error) throw new Error(error.message);
  } else if (action === "feature") {
    const { error } = await admin.from("testimonials").update({ approved: true, featured: true }).eq("id", id);
    if (error) throw new Error(error.message);
  } else if (action === "unfeature") {
    const { error } = await admin.from("testimonials").update({ featured: false }).eq("id", id);
    if (error) throw new Error(error.message);
  } else if (action === "delete") {
    const { error } = await admin.from("testimonials").delete().eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    throw new Error("Unknown testimonial action");
  }

  revalidatePath("/admin");
  revalidatePath("/");
}
