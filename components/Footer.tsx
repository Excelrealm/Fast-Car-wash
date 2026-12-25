import Link from "next/link";
import { HOURS, NAV_ITEMS, SITE } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-3"><BrandLogo /></Link>
          <p className="mt-4 text-sm text-slate-400">Lagos, Nigeria · <a className="text-brand-bright" href={`tel:${SITE.phoneE164}`}>{SITE.phoneDisplay}</a></p>
          <p className="mt-1 text-xs text-slate-500">{SITE.serviceModel}. {SITE.coverageNote}.</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Hours</h4>
          <p className="mt-3 text-sm leading-relaxed text-slate-400"><strong className="text-slate-200">Mobile Car Detailing</strong><br />Mon–Sat<br />Early Bird 4:30–8:00 AM<br />Late Evening 7:30–10:30 PM</p>
          <p className="mt-1 text-xs text-slate-500">{HOURS.detailingNote}</p>
          <p className="mt-3 text-sm text-brand-bright"><span className="pulse-dot mr-2" />All other mobile auto services: {HOURS.other}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Explore</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-400">
            {NAV_ITEMS.map(item => <Link key={item.section} href={item.href} className="hover:text-white">{item.label}</Link>)}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-400">
            <a href={`tel:${SITE.phoneE164}`} className="hover:text-white">{SITE.phoneDisplay}</a>
            <a href={buildWhatsAppUrl("Hi Fast Car Wash, I'd like to book doorstep auto care.")} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
            <p className="text-xs text-slate-500">Vetted doorstep team. Fixed upfront pricing. Add-ons paired with a core package; ₦4,000 minimum call-out.</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-3 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} Fast Car Wash Auto Care. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
