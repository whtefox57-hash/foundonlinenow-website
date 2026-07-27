import GooglePhoneMockup from "@/components/mockups/GooglePhoneMockup";
import ResponsiveMockup from "@/components/mockups/ResponsiveMockup";
import SplitReveal from "@/components/motion/SplitReveal";
import Reveal from "@/components/Reveal";

/**
 * The SEO explainer — demystifies "getting found on Google" in plain
 * language and positions us as the expert.
 */
export default function SeoExplainer() {
  return (
    <section id="seo" className="bg-white py-16 sm:py-24">
      <div className="container-site">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <GooglePhoneMockup />
            <p className="sr-only">
              A phone showing Google results for “landscaper near me” — the
              top-ranked business gets the calls.
            </p>
          </Reveal>

          <Reveal className="order-1 max-w-xl lg:order-2">
            <p className="eyebrow">SEO, in plain language</p>
            <SplitReveal
              as="h2"
              className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Why “Getting Found on Google” Actually Matters
            </SplitReveal>
            <div className="mt-6 space-y-5 leading-relaxed text-muted">
              <p>
                When someone searches “landscaper near me” or “best Chinese
                food near me,” Google decides who shows up first. That ranking
                is called SEO — Search Engine Optimization.
              </p>
              <p>
                Most people never scroll past the first few results. If your
                business isn&apos;t there, you&apos;re invisible — no matter
                how good you are.
              </p>
              <p>
                Here&apos;s what most owners don&apos;t know: how your website
                is <em className="font-semibold not-italic text-ink">built</em>{" "}
                directly affects where you rank. A fast, mobile-friendly site
                with the right words in the right places tells Google
                you&apos;re the answer people are searching for. A slow,
                outdated, or missing site tells Google to skip you.
              </p>
              <p>
                We build every site to be found — fast, mobile-first, and
                structured around the exact terms your customers are typing.
                You run your business. We make sure they can find it.
              </p>
            </div>
          </Reveal>
        </div>

        {/* answers the silent "does it work on phones?" question */}
        <div className="mt-20 grid items-center gap-12 rounded-3xl border border-slate-200/80 bg-canvas p-8 sm:mt-28 sm:p-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="max-w-lg">
            <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              One site. Every device. Perfect.
            </h3>
            <p className="mt-4 leading-relaxed text-muted">
              More than half of your customers will find you on a phone —
              and Google ranks mobile-friendly sites higher. Every site we
              build adapts beautifully to phones, tablets, and desktops, so
              you never lose a customer to a pinch-and-zoom experience.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ResponsiveMockup />
            <p className="sr-only">
              The same website shown side by side on a laptop and a phone,
              adapting perfectly to both screens.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
