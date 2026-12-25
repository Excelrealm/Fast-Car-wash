import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Fast Car Wash Auto Care handles your contact details."
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="container max-w-3xl">
        <span className="eyebrow-pill">LEGAL</span>
        <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Privacy Policy</h1>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-400">
          <p>Last updated: {new Date().getFullYear()}</p>
          <p>
            Fast Car Wash Auto Care provides 100% mobile doorstep auto care across Lagos estates.
            We collect contact details you voluntarily submit through our booking and Car Sales
            waitlist forms (such as your name, phone/WhatsApp number, car model, estate/location,
            gate notes, and email address).
          </p>
          <p>
            We use this information only to respond to your booking request, confirm mobile dispatch
            details, and notify you when Car Sales launches. We do not sell your personal data.
          </p>
          <p>
            Leads are stored privately and access is restricted. To request deletion or correction
            of your details, call or WhatsApp{" "}
            <a className="text-brand-bright" href="tel:+2349023662055">0902 366 2055</a>.
          </p>
          <p>This is placeholder policy copy pending final legal review.</p>
        </div>
      </div>
    </section>
  );
}
