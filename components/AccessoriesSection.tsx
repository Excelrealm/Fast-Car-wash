import { ACCESSORIES } from "@/lib/accessories";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function AccessoriesSection() {
  return (
    <section id="accessories" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow-pill">ACCESSORIES</span>
          <h2>Car Accessories — Delivered or Fitted at Your Compound</h2>
          <p>Browse a curated launch selection. Order or inquire via WhatsApp — no online checkout needed yet.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACCESSORIES.map(item => (
            <article key={item.id} className="flex flex-col rounded-2xl border border-white/10 bg-ink-900/70 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-xl" aria-hidden="true">{item.icon}</span>
              <h3 className="mt-4 text-base font-semibold text-white">{item.name}</h3>
              <p className="mt-1 flex-1 text-sm text-slate-400">{item.description}</p>
              <a className="btn btn-outline mt-4 w-full" href={buildWhatsAppUrl(`Hi Fast Car Wash, I'd like to order/inquire about ${item.name} for doorstep delivery/fitment.`)} target="_blank" rel="noopener noreferrer">Order / Inquire</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
