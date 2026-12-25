"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import clsx from "clsx";
import { useBooking } from "./BookingProvider";
import { LocationAutocomplete } from "./LocationAutocomplete";
import {
  ADDONS, PACKAGES, VEHICLE_SIZES, calculateBooking, formatNaira,
  type AddonId, type PackageId, type VehicleSize
} from "@/lib/pricing";
import { SLOT_LABELS, buildBookingMessage, buildWhatsAppUrl, type SlotKey } from "@/lib/whatsapp";
import { isKnownLagosCity } from "@/lib/locations";

export function BookingModal() {
  const { isOpen, prefill, close } = useBooking();

  const [packageId, setPackageId] = useState<PackageId>("signature");
  const [vehicleSize, setVehicleSize] = useState<VehicleSize>("sedan");
  const [addonIds, setAddonIds] = useState<AddonId[]>([]);
  const [slot, setSlot] = useState<SlotKey>("early");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [carModel, setCarModel] = useState("");
  const [city, setCity] = useState("");
  const [exactLocation, setExactLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setPackageId(prefill.packageId ?? "signature");
    setVehicleSize(prefill.vehicleSize ?? "sedan");
    setAddonIds(prefill.addonIds ?? []);
    setSlot("early");
    setName(""); setPhone(""); setCarModel(""); setCity(""); setExactLocation(""); setNotes("");
    setError(""); setSubmitting(false);
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [isOpen, close]);

  const calc = useMemo(
    () => calculateBooking({ vehicleSize, packageId, addonIds }),
    [vehicleSize, packageId, addonIds]
  );

  if (!isOpen) return null;

  const toggleAddon = (id: AddonId) => {
    setAddonIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) { setError("Enter your name."); return; }
    if (!/^\+?[0-9][0-9\s-]{6,18}$/.test(phone.trim())) { setError("Enter a valid phone number."); return; }
    if (carModel.trim().length < 2) { setError("Enter your car model."); return; }
    if (!isKnownLagosCity(city)) { setError("Select your city/area from the suggestions."); return; }
    if (exactLocation.trim().length < 3) { setError("Enter your exact location (street, estate or house/landmark)."); return; }

    setSubmitting(true);
    const payload = {
      vehicleSize,
      packageId,
      addonIds,
      slot,
      name: name.trim(),
      phone: phone.trim(),
      carModel: carModel.trim(),
      location: city.trim(),
      estateAddress: exactLocation.trim(),
      notes: notes.trim()
    };

    const whatsappUrl = buildWhatsAppUrl(buildBookingMessage(payload));
    const win = window.open(whatsappUrl, "_blank");
    if (win) win.opener = null; else window.location.href = whatsappUrl;

    void fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true
    }).catch(() => {});

    close();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink-950/80 p-4 backdrop-blur-sm sm:items-center"
      role="dialog" aria-modal="true" aria-labelledby="booking-title"
      onClick={close}
    >
      <div
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/10 bg-ink-900 p-6 shadow-glow sm:p-8"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="eyebrow-pill">DOORSTEP BOOKING</span>
            <h2 id="booking-title" className="mt-3 text-2xl font-bold text-white">Reserve your mobile slot</h2>
            <p className="mt-1 text-sm text-slate-400">We&apos;ll send your details to WhatsApp dispatch to confirm.</p>
          </div>
          <button type="button" onClick={close} className="rounded-full border border-white/10 px-3 py-1 text-slate-300 hover:text-white" aria-label="Close booking form">×</button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="field">
              <span>Package</span>
              <select value={packageId} onChange={e => setPackageId(e.target.value as PackageId)}>
                {PACKAGES.map(p => <option key={p.id} value={p.id}>#{p.number} {p.name}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Vehicle size</span>
              <select value={vehicleSize} onChange={e => setVehicleSize(e.target.value as VehicleSize)}>
                {VEHICLE_SIZES.map(v => <option key={v.id} value={v.id}>{v.label}</option>)}
              </select>
            </label>
          </div>

          <label className="field">
            <span>Car model</span>
            <input value={carModel} onChange={e => setCarModel(e.target.value)} placeholder="e.g. Toyota Corolla, Lexus RX" autoComplete="off" required />
          </label>

          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-wider text-slate-400">Add-ons (paired with a core package)</legend>
            <div className="mt-2 grid gap-2">
              {ADDONS.map(a => {
                const checked = addonIds.includes(a.id);
                return (
                  <label key={a.id} className={clsx("checkbox-row", checked && "active")}>
                    <input type="checkbox" checked={checked} onChange={() => toggleAddon(a.id)} />
                    <span>{a.name}</span>
                    <strong>+{formatNaira(a.prices[vehicleSize])}</strong>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="field">
              <span>Preferred window</span>
              <select value={slot} onChange={e => setSlot(e.target.value as SlotKey)}>
                {(Object.entries(SLOT_LABELS) as [SlotKey, string][]).map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Phone / WhatsApp</span>
              <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="0808 232 4114" inputMode="tel" autoComplete="tel" required />
            </label>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-4">
            <label className="field">
              <span>City / area (autofill)</span>
              <LocationAutocomplete
                value={city}
                onChange={setCity}
                placeholder="Type e.g. Lekki, Ikoyi, Ikeja"
                required
              />
              <small className="text-[11px] font-normal normal-case tracking-normal text-slate-500">
                Start typing and pick your area from the list.
              </small>
            </label>

            <label className="field">
              <span>Exact location (manual fill)</span>
              <textarea
                value={exactLocation}
                onChange={e => setExactLocation(e.target.value)}
                rows={2}
                placeholder="Street, estate name, house number or landmark"
                autoComplete="off"
                className="w-full resize-none rounded-xl border border-white/10 bg-ink-950 px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-white outline-none focus:border-brand"
                required
              />
              <small className="text-[11px] font-normal normal-case tracking-normal text-slate-500">
                Tell the team exactly where to drive.
              </small>
            </label>
          </div>

          <label className="field">
            <span>Gate / landmark / multi-car note (optional)</span>
            <input value={notes} onChange={e => setNotes(e.target.value)} placeholder="e.g. 2 cars in compound; gate code with security" autoComplete="off" />
          </label>

          <label className="field">
            <span>Your name</span>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Tunde A." autoComplete="name" required />
          </label>

          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
            <div>
              <span className="block text-xs uppercase tracking-wider text-slate-400">Estimated total</span>
              <strong className="text-xl text-white">{formatNaira(calc.total)}</strong>
            </div>
            <span className="text-right text-xs text-slate-400">#{calc.package.number} {calc.package.name}</span>
          </div>

          <p className="text-xs text-slate-500">
            ₦4,000 minimum call-out. Water access required at compound for detailing. Heavy mud/off-road buildup and multi-car estate discounts confirmed on arrival before work begins.
          </p>

          {error && <p className="text-sm text-red-400" role="alert">{error}</p>}

          <button className="btn btn-primary w-full" type="submit" disabled={submitting}>
            {submitting ? "Opening WhatsApp..." : "Send booking to WhatsApp"}
          </button>

          <p className="text-center text-xs text-slate-500">By sending, you agree to our terms and privacy policy.</p>
        </form>
      </div>
    </div>
  );
}
