import type { Metadata } from "next";
import Link from "next/link";
import clsx from "clsx";
import { requireAdmin } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  logoutAction,
  updateLeadStatusAction,
  moderateTestimonialAction
} from "./actions";
import { formatNaira } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false }
};

export const dynamic = "force-dynamic";

const STATUSES = ["new", "contacted", "confirmed", "completed", "lost"] as const;

type BookingLead = {
  id: number;
  name: string;
  phone: string;
  car_model: string;
  location: string;
  estate_address: string;
  notes: string;
  vehicle_size: string;
  package_id: string;
  addon_ids: string[];
  slot: string;
  total: number;
  status: string;
  created_at: string;
};

type WaitlistLead = {
  id: number;
  contact: string;
  contact_type: string;
  source: string;
  status: string;
  created_at: string;
};

type ClientRow = {
  id: number;
  phone: string;
  name: string;
  car_models: string[];
  primary_location: string;
  total_bookings: number;
  total_spent: number;
  first_booking_at: string | null;
  last_booking_at: string | null;
  is_regular: boolean;
  tags: string[];
  admin_notes: string;
  created_at: string;
};

type TestimonialAdminRow = {
  id: number;
  name: string;
  location: string;
  vehicle: string;
  rating: number;
  message: string;
  source: string;
  approved: boolean;
  featured: boolean;
  created_at: string;
};

function StatusForm({ table, id, status }: { table: string; id: number; status: string }) {
  return (
    <form action={updateLeadStatusAction} className="flex items-center gap-2">
      <input type="hidden" name="table" value={table} />
      <input type="hidden" name="id" value={id} />
      <select
        name="status"
        defaultValue={status}
        className="rounded-lg border border-white/10 bg-ink-950 px-2 py-1 text-xs text-white"
      >
        {STATUSES.map(s => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <button
        type="submit"
        className="rounded-lg border border-brand/40 bg-brand/10 px-2 py-1 text-xs text-brand-bright"
      >
        Save
      </button>
    </form>
  );
}

export default async function AdminPage() {
  const user = await requireAdmin();
  const admin = createSupabaseAdminClient();

  const [
    { data: bookings },
    { data: waitlist },
    { data: clients },
    { data: testimonials }
  ] = await Promise.all([
    admin.from("booking_leads").select("*").order("created_at", { ascending: false }).limit(100),
    admin.from("waitlist_leads").select("*").order("created_at", { ascending: false }).limit(100),
    admin.from("clients").select("*").order("total_bookings", { ascending: false }).limit(100),
    admin.from("testimonials").select("*").order("created_at", { ascending: false }).limit(100)
  ]);

  const bookingRows = (bookings ?? []) as BookingLead[];
  const waitlistRows = (waitlist ?? []) as WaitlistLead[];
  const clientRows = (clients ?? []) as ClientRow[];
  const testimonialRows = (testimonials ?? []) as TestimonialAdminRow[];

  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="eyebrow-pill">ADMIN</span>
            <h1 className="mt-3 text-3xl font-bold text-white">Leads Dashboard</h1>
            <p className="mt-1 text-sm text-slate-400">
              Signed in as {user.email} · {bookingRows.length} bookings ·{" "}
              {waitlistRows.length} waitlist · {clientRows.length} clients ·{" "}
              {testimonialRows.length} reviews
            </p>
          </div>
          <div className="flex gap-2">
            <Link href="/" className="btn btn-outline">View site</Link>
            <form action={logoutAction}>
              <button className="btn btn-outline" type="submit">Sign out</button>
            </form>
          </div>
        </div>

        <div className="mt-8 space-y-10">
          {/* Bookings */}
          <div>
            <h2 className="text-xl font-semibold text-white">Doorstep Bookings</h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[980px] text-left text-sm">
                <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Created</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Vehicle / Package</th>
                    <th className="px-4 py-3">City / Exact location</th>
                    <th className="px-4 py-3">Slot</th>
                    <th className="px-4 py-3">Total</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {bookingRows.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-6 text-slate-500">
                        No bookings yet.
                      </td>
                    </tr>
                  ) : (
                    bookingRows.map(row => (
                      <tr key={row.id} className="align-top">
                        <td className="px-4 py-3 text-slate-400">
                          {new Date(row.created_at).toLocaleString()}
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-medium text-white">{row.name}</div>
                          <a href={`tel:${row.phone}`} className="text-brand-bright">
                            {row.phone}
                          </a>
                        </td>
                        <td className="px-4 py-3 text-slate-300">
                          <div>{row.car_model} · {row.vehicle_size}</div>
                          <div className="text-xs text-slate-500">
                            {row.package_id}
                            {row.addon_ids?.length ? ` + ${row.addon_ids.join(", ")}` : ""}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-300">
                          <div className="font-medium text-white">{row.location}</div>
                          <div className="text-xs text-slate-400">{row.estate_address}</div>
                          {row.notes && (
                            <div className="text-xs text-slate-500">{row.notes}</div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-slate-300">{row.slot}</td>
                        <td className="px-4 py-3 font-semibold text-white">
                          {formatNaira(row.total)}
                        </td>
                        <td className="px-4 py-3">
                          <StatusForm table="booking_leads" id={row.id} status={row.status} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Clients */}
          <div>
            <h2 className="text-xl font-semibold text-white">
              Clients — Regular &amp; Returning
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Auto-built from booking phone numbers. A client becomes{" "}
              <strong className="text-white">Regular</strong> after 2+ bookings.
            </p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[1000px] text-left text-sm">
                <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Client</th>
                    <th className="px-4 py-3">Bookings</th>
                    <th className="px-4 py-3">Total spent</th>
                    <th className="px-4 py-3">Last booking</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Cars</th>
                    <th className="px-4 py-3">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {clientRows.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-6 text-slate-500">
                        No clients yet. Submit a booking to create one.
                      </td>
                    </tr>
                  ) : (
                    clientRows.map(row => (
                      <tr key={row.id} className="align-top">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-white">{row.name || "—"}</span>
                            {row.is_regular && (
                              <span className="rounded-full border border-brand/40 bg-brand/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-bright">
                                Regular
                              </span>
                            )}
                          </div>
                          <a href={`tel:${row.phone}`} className="text-xs text-brand-bright">
                            {row.phone}
                          </a>
                          {row.tags?.length > 0 && (
                            <div className="mt-1 flex flex-wrap gap-1">
                              {row.tags.map(tag => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-slate-300"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 font-semibold text-white">
                          {row.total_bookings}
                        </td>
                        <td className="px-4 py-3 text-slate-200">
                          {formatNaira(row.total_spent)}
                        </td>
                        <td className="px-4 py-3 text-slate-400">
                          {row.last_booking_at
                            ? new Date(row.last_booking_at).toLocaleDateString()
                            : "—"}
                        </td>
                        <td className="px-4 py-3 text-slate-300">
                          {row.primary_location || "—"}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-400">
                          {row.car_models?.join(", ") || "—"}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500">
                          {row.admin_notes || "—"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <h2 className="text-xl font-semibold text-white">Client Reviews</h2>
            <p className="mt-1 text-sm text-slate-400">
              Approve reviews to publish on the homepage. Feature a review to pin it
              first with highlight styling.
            </p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Created</th>
                    <th className="px-4 py-3">Client</th>
                    <th className="px-4 py-3">Rating</th>
                    <th className="px-4 py-3">Review</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {testimonialRows.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-6 text-slate-500">
                        No reviews yet.
                      </td>
                    </tr>
                  ) : (
                    testimonialRows.map(row => (
                      <tr key={row.id} className="align-top">
                        <td className="px-4 py-3 text-slate-400">
                          {new Date(row.created_at).toLocaleString()}
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-medium text-white">{row.name}</div>
                          <div className="text-xs text-slate-400">
                            {row.location} {row.vehicle ? `· ${row.vehicle}` : ""}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gold-soft">
                          {"★".repeat(row.rating)}
                        </td>
                        <td className="max-w-xs px-4 py-3 text-slate-300">
                          {row.message}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={clsx(
                              "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase",
                              row.approved
                                ? "bg-brand/15 text-brand-bright"
                                : "bg-white/10 text-slate-400"
                            )}
                          >
                            {row.approved
                              ? row.featured
                                ? "Featured"
                                : "Approved"
                              : "Pending"}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1.5">
                            {!row.approved ? (
                              <form action={moderateTestimonialAction}>
                                <input type="hidden" name="id" value={row.id} />
                                <input type="hidden" name="action" value="approve" />
                                <button className="rounded-lg border border-brand/40 bg-brand/10 px-2 py-1 text-xs text-brand-bright">
                                  Approve
                                </button>
                              </form>
                            ) : (
                              <form action={moderateTestimonialAction}>
                                <input type="hidden" name="id" value={row.id} />
                                <input type="hidden" name="action" value="unapprove" />
                                <button className="rounded-lg border border-white/10 px-2 py-1 text-xs text-slate-300">
                                  Unpublish
                                </button>
                              </form>
                            )}

                            {row.approved && !row.featured && (
                              <form action={moderateTestimonialAction}>
                                <input type="hidden" name="id" value={row.id} />
                                <input type="hidden" name="action" value="feature" />
                                <button className="rounded-lg border border-gold/40 bg-gold/10 px-2 py-1 text-xs text-gold-soft">
                                  Feature
                                </button>
                              </form>
                            )}

                            {row.featured && (
                              <form action={moderateTestimonialAction}>
                                <input type="hidden" name="id" value={row.id} />
                                <input type="hidden" name="action" value="unfeature" />
                                <button className="rounded-lg border border-white/10 px-2 py-1 text-xs text-slate-300">
                                  Unfeature
                                </button>
                              </form>
                            )}

                            <form action={moderateTestimonialAction}>
                              <input type="hidden" name="id" value={row.id} />
                              <input type="hidden" name="action" value="delete" />
                              <button className="rounded-lg border border-red-500/30 bg-red-500/10 px-2 py-1 text-xs text-red-400">
                                Delete
                              </button>
                            </form>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Waitlist */}
          <div>
            <h2 className="text-xl font-semibold text-white">Car Sales Waitlist</h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Created</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {waitlistRows.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-6 text-slate-500">
                        No waitlist entries yet.
                      </td>
                    </tr>
                  ) : (
                    waitlistRows.map(row => (
                      <tr key={row.id}>
                        <td className="px-4 py-3 text-slate-400">
                          {new Date(row.created_at).toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-white">{row.contact}</td>
                        <td className="px-4 py-3 text-slate-400">{row.contact_type}</td>
                        <td className="px-4 py-3">
                          <StatusForm table="waitlist_leads" id={row.id} status={row.status} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
