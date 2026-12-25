"use client";

import { useState, type FormEvent } from "react";
import clsx from "clsx";

const PILLARS = [
  { title: "Buy Verified Cars", body: "Pre-inspected vehicles with full diagnostic and history checks.", icon: (<svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="M4 15h16l-2-5H6l-2 5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="8" cy="17" r="1.6" stroke="currentColor" strokeWidth="1.8" /><circle cx="16" cy="17" r="1.6" stroke="currentColor" strokeWidth="1.8" /><path d="m9 9 2-2 2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>) },
  { title: "Sell Your Car", body: "Transparent market valuations and safe, direct buyer matching.", icon: (<svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="M5 8h14l-2 8H7L5 8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8 8V6a4 4 0 0 1 8 0v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>) },
  { title: "Car Upgrades", body: "Trade in your current vehicle and step up smoothly.", icon: (<svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="M12 19V5m0 0-4 4m4-4 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><path d="M5 19h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>) }
];

export function CarSalesSection() {
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<{ type: "idle" | "loading" | "success" | "error"; message: string }>({ type: "idle", message: "" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const website = String(new FormData(e.currentTarget).get("website") ?? "");
    if (!contact.trim()) { setStatus({ type: "error", message: "Enter your WhatsApp number or email." }); return; }
    setStatus({ type: "loading", message: "Joining..." });
    try {
      const response = await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contact, website }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error ?? "Could not join the waitlist.");
      setStatus({ type: "success", message: data.message ?? "You're on the early-access list." });
      setContact("");
    } catch (err) {
      setStatus({ type: "error", message: err instanceof Error ? err.message : "Could not join. Please try WhatsApp instead." });
    }
  }

  return (
    <section id="sales" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow-pill gold">EARLY ACCESS</span>
          <h2>Car Sales, Buying &amp; Upgrades</h2>
          <p>A trusted way to buy verified vehicles, sell your current ride, or trade up seamlessly — launching soon.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {PILLARS.map(pillar => (
            <article key={pillar.title} className="rounded-2xl border border-white/10 bg-ink-900/70 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold-soft" aria-hidden="true">{pillar.icon}</span>
              <h3 className="mt-4 text-base font-semibold text-white">{pillar.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{pillar.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <form onSubmit={handleSubmit} className="mx-auto flex max-w-2xl flex-col gap-3 rounded-2xl border border-white/10 bg-ink-900/80 p-3 sm:flex-row" noValidate>
            <label className="sr-only" htmlFor="waitlist-contact">WhatsApp number or email</label>
            <input id="waitlist-contact" name="contact" type="text" value={contact} onChange={e => setContact(e.target.value)} placeholder="Enter WhatsApp number or email" className="w-full flex-1 rounded-xl border border-white/10 bg-ink-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand" autoComplete="email" />
            <input className="hp-field" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button className="btn btn-gold whitespace-nowrap" type="submit" disabled={status.type === "loading"}>{status.type === "loading" ? "Joining..." : "Join Waitlist"}</button>
          </form>
          <p className="mt-3 text-center text-xs text-slate-500">Early-access only. No spam. We&apos;ll message when verified cars go live.</p>
          {status.message && (
            <p className={clsx("mt-3 text-center text-sm", status.type === "success" ? "text-brand-bright" : status.type === "error" ? "text-red-400" : "text-slate-400")} role="status" aria-live="polite">{status.message}</p>
          )}
        </div>
      </div>
    </section>
  );
}
