import { ChevronDown } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const faqs = [
  {
    q: "Is a website really worth it for a small business?",
    a: "Yes — even a simple site pays for itself with a few new customers, and it works for you 24/7. It's your storefront for everyone who searches before they call.",
  },
  {
    q: "Do I have to pay a monthly fee?",
    a: "No. Unlike Wix or Squarespace, you own your site outright. Hosting itself costs most small businesses little to nothing, and there's no required subscription. If you'd rather never touch the technical side, our optional Care Plan handles it — but it's exactly that: optional.",
  },
  {
    q: "How long does it take?",
    a: "Most sites go live in days. Larger custom projects take longer, and we'll give you a clear timeline with your quote.",
  },
  {
    q: "What if I don't have a website yet?",
    a: "Perfect — that's exactly who we help. Starting fresh is often easier than fixing an old site, and you'll be online faster than you think.",
  },
  {
    q: "Can you help bigger companies with custom features?",
    a: "Absolutely. We build custom, specialty sites too — booking systems, e-commerce, integrations, and fully bespoke designs. Just ask.",
  },
  {
    q: "What does hosting actually cost?",
    a: "For most small-business sites, hosting is cheap — often just a few dollars a month or less on modern platforms — plus a small yearly domain fee. We set it up in your name so you're never locked in, or our optional Care Plan can handle all of it for you.",
  },
];

export default function Faq() {
  return (
    <section className="container-site py-16 sm:py-24" aria-label="Frequently asked questions">
      <SectionHeading
        eyebrow="FAQ"
        title="Questions owners actually ask"
      />
      <Reveal className="mx-auto mt-12 max-w-3xl">
        <div className="divide-y divide-slate-200/80 rounded-3xl border border-slate-200/80 bg-white shadow-soft">
          {faqs.map((faq) => (
            <details key={faq.q} className="group px-7 py-5 sm:px-8">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-1 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {faq.q}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-brand transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-2 pt-3 leading-relaxed text-muted">{faq.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
