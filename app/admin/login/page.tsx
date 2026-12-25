import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { loginAction } from "../actions";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false }
};

const ERRORS: Record<string, string> = {
  missing: "Enter your email and password.",
  invalid: "Invalid email or password.",
  unauthorized: "This account is not authorized for admin access."
};

export default async function AdminLoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect("/admin");

  const { error } = await searchParams;

  return (
    <section className="section">
      <div className="container max-w-md">
        <span className="eyebrow-pill">ADMIN</span>
        <h1 className="mt-4 text-3xl font-bold text-white">Staff Login</h1>
        <p className="mt-2 text-sm text-slate-400">
          Private access to bookings and Car Sales waitlist leads.
        </p>

        <form action={loginAction} className="mt-6 space-y-4 rounded-2xl border border-white/10 bg-ink-900 p-6">
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>

          <label className="field">
            <span>Password</span>
            <input name="password" type="password" autoComplete="current-password" required />
          </label>

          {error && ERRORS[error] && (
            <p className="text-sm text-red-400" role="alert">{ERRORS[error]}</p>
          )}

          <button className="btn btn-primary w-full" type="submit">Sign in</button>

          <p className="text-center text-xs text-slate-500">
            <Link href="/" className="hover:text-white">← Back to website</Link>
          </p>
        </form>
      </div>
    </section>
  );
}
