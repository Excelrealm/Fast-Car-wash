import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Fast Car Wash Auto Care — Lagos | 100% Mobile Doorstep Detailing & 24hr Dispatch",
    template: "%s | Fast Car Wash Auto Care"
  },
  description:
    "100% mobile doorstep auto care across Lagos estates. Scratch-free detailing, early-bird and late-evening slots, fixed upfront pricing, plus 24/7 mobile dispatch for checks, vulcanizing, lubrication and genuine parts.",
  keywords: [
    "mobile car wash Lagos", "doorstep detailing Lagos", "estate car wash Lagos",
    "24hr mobile auto care Lagos", "vulcanizing Lagos", "car detailing at home Lagos"
  ],
  openGraph: {
    title: "Fast Car Wash Auto Care — Lagos",
    description:
      "Doorstep detailing and 24/7 mobile auto care across Lagos estates. Fixed upfront pricing, scratch-free guarantee, and multi-car estate discounts.",
    url: SITE.url, siteName: SITE.name, locale: "en_NG", type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Fast Car Wash Auto Care Lagos — mobile doorstep auto care" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Fast Car Wash Auto Care — Lagos",
    description:
      "Doorstep detailing and 24/7 mobile auto care across Lagos estates. Fixed upfront pricing, scratch-free guarantee, and multi-car estate discounts.",
    images: ["/og-image.jpg"]
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoWash",
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phoneE164,
  description: "100% mobile doorstep car detailing and 24/7 auto care across Lagos estates.",
  serviceType: "Mobile car wash, detailing and auto care",
  areaServed: "Lagos, Nigeria",
  priceRange: "₦₦",
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], opens: "04:30", closes: "08:00", description: "Mobile car detailing early bird" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], opens: "19:30", closes: "22:30", description: "Mobile car detailing late evening" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "00:00", closes: "23:59", description: "24/7 mobile dispatch for checks, vulcanizing, lubrication and parts" }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
