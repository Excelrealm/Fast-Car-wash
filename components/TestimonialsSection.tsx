"use client";

import { useState, type FormEvent } from "react";
import clsx from "clsx";
import { useRouter } from "next/navigation";

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  vehicle: string;
  rating: number;
  message: string;
  source: string;
  featured: boolean;
  created_at: string;
}

export function TestimonialsSection({
  initialTestimonials
}: {
  initialTestimonials: Testimonial[];
}) {
  const router = useRouter();
  const [testimonials] = useState(initialTestimonials);

  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: "idle", text: "" });

    if (name.trim().length < 2) {
      setStatus({ type: "error", text: "Enter your name." });
      return;
    }
    if (location.trim().length < 2) {
      setStatus({ type: "error", text: "Enter your estate or area." });
      return;
    }
    if (message.trim().length < 12) {
      setStatus({ type: "error", text: "Tell us a little more about your experience." });
      return;
    }

    setStatus({ type: "loading", text: "Submitting..." });

    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          location: location.trim(),
          vehicle: vehicle.trim(),
          rating,
          message: message.trim(),
          website
        })
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Could not submit review.");

      setStatus({
        type: "success",
        text: data.message ?? "Thanks! Your review will appear once approved."
      });
      setName("");
      setLocation("");
      setVehicle("");
      setRating(5);
      setMessage("");
      setFormOpen(false);
      router.refresh();
    } catch (err) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Could not submit review."
      });
    }
  }

  return (
    <section id="reviews" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow-pill">CLIENT REVIEWS</span>
          <h2>Trusted by Lagos Commuters</h2>
          <p>
            Real feedback from doorstep detailing and 24hr mobile dispatch clients across Lagos estates.
          </p>
        </div>

        {testimonials.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-ink-900/70 p-6 text-center">
            <p className="text-sm text-slate-300">
              No approved reviews yet — be the first to share your experience.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((t) => (
              <article
                key={t.id}
                className={clsx(
                  "flex flex-col rounded-2xl border p-5",
                  t.featured
                    ? "border-brand/50 bg-brand/[0.07] shadow-glow"
                    : "border-white/10 bg-ink-900/70"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-gold-soft" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className={i < t.rating ? "opacity-100" : "opacity-25"}>
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-400">
                    {t.source === "google" ? "Google Review" : t.source === "whatsapp" ? "WhatsApp" : "Verified Client"}
                  </span>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-200">
                  “{t.message}”
                </p>

                <div className="mt-5 border-t border-white/10 pt-3">
                  <strong className="block text-sm text-white">{t.name}</strong>
                  <span className="text-xs text-slate-400">
                    {[t.location, t.vehicle].filter(Boolean).join(" · ")}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          {!formOpen ? (
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setFormOpen(true)}
            >
              Leave a review
            </button>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto max-w-xl space-y-4 rounded-2xl border border-white/10 bg-ink-900 p-6 text-left"
              noValidate
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-white">Share your experience</h3>
                <button
                  type="button"
                  className="text-xs text-slate-400 hover:text-white"
                  onClick={() => setFormOpen(false)}
                >
                  Cancel
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="field">
                  <span>Your name</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tunde A."
                    required
                  />
                </label>
                <label className="field">
                  <span>Estate / area</span>
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Lekki Phase 1"
                    required
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="field">
                  <span>Vehicle (optional)</span>
                  <input
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    placeholder="e.g. Toyota Corolla"
                  />
                </label>
                <label className="field">
                  <span>Rating</span>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>{n} star{n > 1 ? "s" : ""}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="field">
                <span>Your review</span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  placeholder="How was the doorstep service?"
                  className="w-full rounded-xl border border-white/10 bg-ink-950 px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-white outline-none focus:border-brand"
                  required
                />
              </label>

              <input
                type="text"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="hp-field"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {status.text && (
                <p
                  className={clsx(
                    "text-sm",
                    status.type === "error" ? "text-red-400" : "text-brand-bright"
                  )}
                  role="status"
                >
                  {status.text}
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={status.type === "loading"}
              >
                {status.type === "loading" ? "Submitting..." : "Submit review"}
              </button>
              <p className="text-center text-xs text-slate-500">
                Reviews are checked before appearing publicly.
              </p>
            </form>
          )}

          {!formOpen && status.text && (
            <p
              className={clsx(
                "mt-3 text-sm",
                status.type === "error" ? "text-red-400" : "text-brand-bright"
              )}
              role="status"
            >
              {status.text}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
