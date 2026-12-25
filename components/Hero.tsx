import Image from "next/image";
import { HOURS, SITE } from "@/lib/site";
import { BookButton } from "./booking/BookButton";

export function Hero() {
  return (
    <section id="services" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-hero-radial" aria-hidden="true" />
      <div className="container relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
        <div>
          <span className="eyebrow-pill">LAGOS • 100% MOBILE DOORSTEP CARE</span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Doorstep Detailing.<br />
            <span className="text-white/90">Your Saturday Stays Yours.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            We bring scratch-free detailing, 24hr checks, vulcanizing, lubrication and genuine parts straight to your compound — with early-bird and late-evening slots built around Lagos work hours. Water access provided at your estate.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookButton className="btn btn-primary btn-lg">Book Doorstep Service</BookButton>
            <a className="btn btn-outline btn-lg" href="#packages">Explore Packages</a>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400">
            <span>Vetted doorstep team</span>
            <span>₦4,000 minimum call-out</span>
            <span>Multi-car estate discounts</span>
          </div>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <span className="mt-0.5 text-brand" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
                <path d="M12 7v5l3.2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="text-sm leading-relaxed text-slate-300">
              <p><strong className="text-white">Mobile Car Detailing:</strong> {HOURS.detailing}</p>
              <p className="mt-1 text-xs text-slate-400">{HOURS.detailingNote}</p>
              <p className="mt-1 text-brand-bright"><span className="pulse-dot mr-2" />All other mobile auto services: {HOURS.other}</p>
            </div>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[640px]">
          <div className="relative aspect-[4/3] w-full">
            <Image
              src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80"
              alt="Freshly detailed luxury SUV at a Lagos residence"
              fill priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover [mask-image:radial-gradient(72%_72%_at_50%_50%,#000_58%,transparent_100%)] [-webkit-mask-image:radial-gradient(72%_72%_at_50%_50%,#000_58%,transparent_100%)]"
            />
          </div>
          <div className="absolute bottom-0 left-0 flex items-center gap-3 rounded-2xl border border-brand/25 bg-ink-900/90 p-4 backdrop-blur sm:left-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-brand/30 bg-brand/10 text-brand-bright" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path d="M12 3 5 6v5.5c0 4.4 2.9 7.6 7 9.5 4.1-1.9 7-5.1 7-9.5V6l-7-3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <small className="block text-xs text-slate-400">Scratch-Free Doorstep Guarantee</small>
              <a className="text-sm font-semibold text-brand-bright" href={`tel:${SITE.phoneE164}`}>{SITE.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
