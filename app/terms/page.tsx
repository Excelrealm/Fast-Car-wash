import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for Fast Car Wash Auto Care mobile doorstep booking and waitlist."
};

export default function TermsPage() {
  return (
    <section className="section">
      <div className="container max-w-3xl">
        <span className="eyebrow-pill">LEGAL</span>
        <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Terms</h1>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-400">
          <p>Last updated: {new Date().getFullYear()}</p>
          <p>
            Fast Car Wash Auto Care provides 100% mobile doorstep auto care across Lagos estates.
            Prices shown are for mobile detailing by vehicle size.
          </p>
          <p>
            A ₦4,000 minimum mobile call-out applies. Enhancement add-ons must be paired with a core
            package and cannot be booked standalone.
          </p>
          <p>
            Mobile detailing requires water access at your compound. Heavy mud or off-road buildup
            and multi-car estate group discounts are confirmed on arrival before work begins.
          </p>
          <p>
            Submitting a booking request does not guarantee a slot until confirmed by our team via
            WhatsApp or phone. Car Sales, Buying &amp; Upgrades are not live yet; joining the waitlist
            only registers early-access interest.
          </p>
          <p>This is placeholder terms copy pending final legal review.</p>
        </div>
      </div>
    </section>
  );
}
