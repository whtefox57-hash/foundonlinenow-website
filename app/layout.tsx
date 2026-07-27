import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Nav from "@/components/Nav";
import StickyMobileCta from "@/components/StickyMobileCta";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Get Your Business Found Online`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "affordable small business website",
    "get found on Google",
    "small business web design",
    "SEO-ready website",
    "website for landscapers",
    "website for restaurants",
    "website for contractors",
    "custom business website",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — Get Your Business Found Online`,
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary",
    title: `${site.name} — Get Your Business Found Online`,
    description: site.description,
  },
};

// Organization schema — helps Google understand who we are and what we do.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.email,
  areaServed: "Worldwide",
  priceRange: "$300 - $2500+",
  makesOffer: [
    { "@type": "Offer", name: "Starter website", price: "300", priceCurrency: "USD" },
    { "@type": "Offer", name: "Professional website", price: "900", priceCurrency: "USD" },
    { "@type": "Offer", name: "Premium / custom website", price: "2500", priceCurrency: "USD" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <SmoothScroll />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyMobileCta />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
