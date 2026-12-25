"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { NAV_ITEMS } from "@/lib/site";
import { BrandLogo } from "./BrandLogo";
import { useBooking } from "./booking/BookingProvider";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { open } = useBooking();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(isHome ? "services" : "");

  useEffect(() => {
    if (!isHome) { setActive(""); return; }
    const sections = NAV_ITEMS.map(i => document.getElementById(i.section)).filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/85 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)} aria-label="Fast Car Wash Auto Care home">
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map(item => (
            <Link key={item.section} href={item.href} className={clsx("relative rounded-full px-3.5 py-2 text-sm transition", active === item.section ? "text-brand-bright" : "text-slate-300 hover:text-white")} aria-current={active === item.section ? "location" : undefined}>
              <span className="inline-flex items-center gap-2">
                {item.label}
                {item.badge && <span className="rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gold-soft">{item.badge}</span>}
              </span>
              {active === item.section && <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-brand" />}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <button className="btn btn-primary" type="button" onClick={() => open()}>Book Now</button>
        </div>

        <button className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-white/15 lg:hidden" type="button" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(v => !v)}>
          <span className={clsx("h-0.5 w-5 bg-white transition", menuOpen && "translate-y-2 rotate-45")} />
          <span className={clsx("h-0.5 w-5 bg-white transition", menuOpen && "opacity-0")} />
          <span className={clsx("h-0.5 w-5 bg-white transition", menuOpen && "-translate-y-2 -rotate-45")} />
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-white/10 bg-ink-950 px-5 pb-6 pt-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map(item => (
              <Link key={item.section} href={item.href} onClick={() => setMenuOpen(false)} className={clsx("flex items-center justify-between rounded-xl px-4 py-3 text-base", active === item.section ? "bg-brand/10 text-brand-bright" : "text-slate-200")}>
                {item.label}
                {item.badge && <span className="rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-gold-soft">{item.badge}</span>}
              </Link>
            ))}
          </div>
          <button className="btn btn-primary mt-4 w-full" type="button" onClick={() => { setMenuOpen(false); open(); }}>Book Now</button>
        </div>
      )}
    </header>
  );
}
