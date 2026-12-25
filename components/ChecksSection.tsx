import { SITE } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const ITEMS = [
  { title: "Quick & Thorough Checks", body: "Fast mobile diagnostics and practical checks at your compound before you head into traffic.", icon: (<svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" /><path d="M4 12h16M12 4v16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>) },
  { title: "Vulcanizing", body: "Mobile tire repair dispatched 24/7 when a puncture threatens your schedule.", icon: (<svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>) },
  { title: "Lubrication", body: "Fluids and lubrication handled cleanly at your location — no roadside haggling.", icon: (<svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="M12 3c3.2 4 5 6.4 5 9a5 5 0 0 1-10 0c0-2.6 1.8-5 5-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>) },
  { title: "Genuine Parts", body: "Genuine parts delivered and fitted at your compound with clear guidance.", icon: (<svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="M7 7h10l2 5v5H5v-5l2-5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8 17v2m8-2v2M9 12h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>) }
];

export function ChecksSection() {
  return (
    <section id="checks" className="section">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow-pill">24-HOUR MOBILE DISPATCH</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">Checks, Repair &amp; Genuine Parts</h2>
            <p className="mt-3 text-base text-slate-400">We come to you. 24/7 mobile dispatch for quick &amp; thorough checks, vulcanizing, lubrication, and genuine parts delivery/fitment.</p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-brand/25 bg-brand/10 px-4 py-3">
            <span className="pulse-dot" />
            <div>
              <strong className="block text-sm text-white">24/7 mobile dispatch</strong>
              <small className="text-xs text-slate-400">Open 24 hours · We come to you</small>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map(item => (
            <article key={item.title} className="rounded-2xl border border-white/10 bg-ink-900/70 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-brand-bright" aria-hidden="true">{item.icon}</span>
              <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{item.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-300"><strong className="text-white">Need urgent mobile dispatch?</strong> Call or WhatsApp — we&apos;ll come to your compound.</p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a className="btn btn-primary" href={`tel:${SITE.phoneE164}`}>Call {SITE.phoneDisplay}</a>
            <a className="btn btn-outline" href={buildWhatsAppUrl("Hi Fast Car Wash, I need urgent 24hr mobile dispatch.")} target="_blank" rel="noopener noreferrer">WhatsApp dispatch</a>
          </div>
        </div>
      </div>
    </section>
  );
}
