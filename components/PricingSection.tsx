"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import {
  ADDONS, PACKAGES, VEHICLE_SIZES, calculateBooking, formatNaira, getPackage,
  type AddonId, type PackageId, type VehicleSize
} from "@/lib/pricing";
import { BookButton } from "./booking/BookButton";
import { useBooking } from "./booking/BookingProvider";

const POLICIES = [
  "100% mobile doorstep care across Lagos estates",
  "Water access provided at compound for detailing",
  "₦4,000 minimum mobile call-out",
  "Add-ons must be paired with a core package",
  "Heavy mud / off-road buildup confirmed on arrival",
  "Multi-car estate group discounts available"
];

export function PricingSection() {
  const { open } = useBooking();
  const [vehicleSize, setVehicleSize] = useState<VehicleSize>("sedan");
  const [packageId, setPackageId] = useState<PackageId>("signature");
  const [addonIds, setAddonIds] = useState<AddonId[]>([]);

  const calc = useMemo(
    () => calculateBooking({ vehicleSize, packageId, addonIds }),
    [vehicleSize, packageId, addonIds]
  );

  const toggleAddon = (id: AddonId) => {
    setAddonIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const selectAndBook = (id: PackageId) => {
    setPackageId(id);
    open({ packageId: id, vehicleSize, addonIds });
  };

  return (
    <section id="packages" className="section relative">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow-pill">MOBILE DETAILING PACKAGES</span>
          <h2>Transparent Mobile Pricing by Vehicle Size</h2>
          <p>
            Choose your vehicle size, then tap any package to book instantly. You can still tweak add-ons inside the booking form.
          </p>

          <div className="segmented" role="tablist" aria-label="Vehicle size">
            {VEHICLE_SIZES.map(v => (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={vehicleSize === v.id}
                className={clsx("seg-btn", vehicleSize === v.id && "active")}
                onClick={() => setVehicleSize(v.id)}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pricing-grid">
          {PACKAGES.map(pkg => {
            const selected = packageId === pkg.id;
            const price = pkg.prices[vehicleSize];
            const savings = pkg.id === "signature"
              ? Math.max(0, getPackage("cabin").prices[vehicleSize] + getPackage("gloss").prices[vehicleSize] - price)
              : 0;

            return (
              <article
                key={pkg.id}
                onClick={() => selectAndBook(pkg.id)}
                className={clsx(
                  "package-card cursor-pointer",
                  pkg.popular && "is-popular",
                  selected && "is-selected"
                )}
              >
                {pkg.popular && <span className="popular-badge">Most Popular</span>}

                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Package {pkg.number}
                </span>
                <h3 className="mt-1">{pkg.name}</h3>
                <p className="package-desc">{pkg.description}</p>

                <div className="price">{formatNaira(price)}</div>

                {savings > 0 && (
                  <span className="mt-1 text-xs font-semibold text-brand-bright">
                    Save {formatNaira(savings)} bundled
                  </span>
                )}

                <ul className="feature-list">
                  {pkg.features.map(f => <li key={f}>{f}</li>)}
                </ul>

                <button
                  type="button"
                  className={clsx("btn select-btn", selected ? "btn-primary" : "btn-outline")}
                  aria-pressed={selected}
                  onClick={(e) => {
                    e.stopPropagation();
                    selectAndBook(pkg.id);
                  }}
                >
                  {selected ? "Continue Booking" : "Select & Book"}
                </button>
              </article>
            );
          })}
        </div>

        <div className="addons-bar">
          <div>
            <span className="addons-label">Enhancement Add-ons</span>
            <p className="mt-1 text-xs text-slate-500">
              Pick add-ons first if you want them included, or add them inside the booking modal after selecting a package.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {ADDONS.map(a => {
              const active = addonIds.includes(a.id);
              return (
                <button
                  key={a.id}
                  type="button"
                  className={clsx("addon-chip", active && "active")}
                  aria-pressed={active}
                  onClick={() => toggleAddon(a.id)}
                  title={a.description}
                >
                  <span>{a.name}</span>
                  <strong>+{formatNaira(a.prices[vehicleSize])}</strong>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 grid gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-xs text-slate-400 sm:grid-cols-2 lg:grid-cols-3">
          {POLICIES.map(p => (
            <span key={p} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
              {p}
            </span>
          ))}
        </div>

        <div className="estimate-bar">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              Your estimate
            </span>
            <strong className="mt-1 block text-base text-white">
              #{calc.package.number} {calc.package.name}
            </strong>
            <span className="text-sm text-slate-400">
              {VEHICLE_SIZES.find(v => v.id === vehicleSize)?.label}
              {calc.addons.length > 0 ? ` · ${calc.addons.map(a => a.name).join(", ")}` : " · No add-ons"}
            </span>
          </div>

          <div className="sm:text-right">
            <small className="block text-xs uppercase tracking-wider text-slate-400">Total</small>
            <strong className="text-2xl text-white">{formatNaira(calc.total)}</strong>
          </div>

          <BookButton
            className="btn btn-primary"
            prefill={{ packageId, vehicleSize, addonIds }}
          >
            Continue to booking
          </BookButton>
        </div>
      </div>
    </section>
  );
}
