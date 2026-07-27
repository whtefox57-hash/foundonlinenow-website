import type { Metadata } from "next";
import CtaBlock from "@/components/CtaBlock";
import DoorReveal from "@/components/DoorReveal";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import PricingTeaser from "@/components/PricingTeaser";
import Process from "@/components/Process";
import Segmentation from "@/components/Segmentation";
import SeoExplainer from "@/components/SeoExplainer";
import Testimonials from "@/components/Testimonials";
import TradesMarquee from "@/components/TradesMarquee";
import TrustStrip from "@/components/TrustStrip";
import ValueCards from "@/components/ValueCards";
import WorkGrid from "@/components/WorkGrid";
import { flags, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} — Fast, Modern Websites That Get Found on Google`,
  description:
    "Affordable small business websites, built to rank on Google and live in days. You own it outright — no monthly subscriptions. Get a free quote today.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} — Fast, Modern Websites That Get Found on Google`,
    description:
      "Affordable, SEO-ready websites that turn searches into customers — usually live in days.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TradesMarquee />

      {/* THE SIGNATURE — scroll-driven door reveal (invisible → found) */}
      <DoorReveal />

      {/* HIDDEN UNTIL READY: flip flags.showTrustStrip in lib/site.ts */}
      {flags.showTrustStrip && <TrustStrip />}

      <Segmentation />
      <ValueCards />
      <SeoExplainer />
      <Process />

      {/* HIDDEN UNTIL READY: flip flags.showWork in lib/site.ts */}
      {flags.showWork && <WorkGrid />}

      {/* HIDDEN UNTIL READY: flip flags.showTestimonials in lib/site.ts */}
      {flags.showTestimonials && <Testimonials />}

      <PricingTeaser />
      <Faq />
      <CtaBlock />
    </>
  );
}
