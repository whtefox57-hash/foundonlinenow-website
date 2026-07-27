import { BarChart3, Check, Rocket, ShieldCheck, TrendingUp, Users, X } from "lucide-react";

/**
 * Old-website vs new-website comparison — the "I need this" trigger.
 * HTML/CSS recreation of the provided OLD vs NEW comparison asset:
 * a dated, cluttered grey site against a modern, clean blue rebuild.
 */

function OldSite() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-300 bg-slate-200 shadow-card" aria-hidden="true">
      {/* grey browser chrome */}
      <div className="flex items-center gap-1.5 bg-slate-400/60 px-3 py-1.5">
        <span className="h-2 w-2 rounded-full bg-slate-500" />
        <span className="h-2 w-2 rounded-full bg-slate-500" />
        <span className="h-2 w-2 rounded-full bg-slate-500" />
      </div>
      <div className="bg-[#EDEDE8] p-2.5">
        {/* old top nav */}
        <div className="flex items-center justify-between border border-slate-300 bg-[#F7F7F2] px-2 py-1.5">
          <span className="font-serif text-[8px] font-bold text-slate-700">
            OldSite.com
          </span>
          <span className="hidden text-[6px] text-slate-500 sm:block">
            Home | About Us | Products | Services | Photo Gallery | Contact Us
          </span>
        </div>

        <div className="mt-1.5 flex gap-1.5">
          {/* Main Menu sidebar */}
          <div className="w-[26%] space-y-1.5">
            <div className="border border-slate-300 bg-[#F7F7F2]">
              <p className="border-b border-slate-300 bg-slate-300/60 px-1.5 py-1 text-[6.5px] font-bold text-slate-700">
                Main Menu
              </p>
              <ul className="space-y-0.5 px-1.5 py-1 text-[6px] text-blue-800 underline">
                <li>• Home</li>
                <li>• About Us</li>
                <li>• Products</li>
                <li>• Services</li>
                <li>• Testimonials</li>
                <li>• News</li>
                <li>• Links</li>
              </ul>
            </div>
            <div className="border border-slate-300 bg-[#F7F7F2]">
              <p className="border-b border-slate-300 bg-slate-300/60 px-1.5 py-1 text-[6.5px] font-bold text-slate-700">
                Latest News
              </p>
              <p className="px-1.5 py-1 text-[5.5px] leading-relaxed text-slate-500">
                07/01/2018 — Company update…
                <br />
                <span className="text-blue-800 underline">read more…</span>
              </p>
            </div>
          </div>

          {/* center column */}
          <div className="flex-1 space-y-1.5">
            <div className="border border-slate-300 bg-[#F7F7F2] px-2 py-1.5 text-center">
              <p className="font-serif text-[8px] font-bold text-red-800">
                Welcome to Our Website
              </p>
              <p className="mt-0.5 text-[6px] leading-snug text-slate-600">
                We provide the best products and services at the most
                affordable prices.
              </p>
            </div>
            <div className="border border-yellow-500 bg-yellow-100 px-2 py-1.5 text-center">
              <p className="text-[7px] font-bold text-red-700">
                SPECIAL OFFER!
              </p>
              <p className="text-[5.5px] leading-snug text-red-600">
                Get 20% off all products this month only! Limited time. Call
                now!
              </p>
            </div>
            <div className="border border-slate-300 bg-[#F7F7F2] p-1.5">
              <p className="text-[6.5px] font-bold text-slate-700">
                Our Products
              </p>
              <div className="mt-1 grid grid-cols-4 gap-1">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="border border-slate-300 bg-white p-0.5">
                    <div className="h-4 w-full bg-gradient-to-br from-slate-300 to-slate-400" />
                    <p className="mt-0.5 text-center text-[5px] text-slate-600">
                      Product {n}
                    </p>
                    <p className="text-center text-[4.5px] text-blue-800 underline">
                      More info…
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <p className="mt-1.5 text-center text-[5.5px] text-slate-500">
          © 2018 OldSite.com. All rights reserved.
        </p>
      </div>
    </div>
  );
}

function NewSite() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card" aria-hidden="true">
      {/* modern nav */}
      <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2">
        <span className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-sm bg-brand" />
          <span className="text-[8px] font-bold text-ink">NewSite</span>
        </span>
        <span className="hidden items-center gap-2 text-[6px] text-muted sm:flex">
          <span className="font-semibold text-brand">Home</span>
          <span>About</span>
          <span>Services</span>
          <span>Blog</span>
        </span>
        <span className="rounded-md bg-brand px-2 py-1 text-[6px] font-semibold text-white">
          Contact Us
        </span>
      </div>

      {/* hero */}
      <div className="grid grid-cols-[1.15fr_1fr] items-center gap-2 px-3 py-3">
        <div>
          <p className="text-[11px] font-extrabold leading-tight text-ink">
            Smart Solutions.
            <br />
            <span className="text-brand">Real Results.</span>
          </p>
          <p className="mt-1 text-[6px] leading-relaxed text-muted">
            We help businesses grow with innovative solutions and measurable
            results you can count on.
          </p>
          <div className="mt-1.5 flex gap-1">
            <span className="rounded-md bg-brand px-1.5 py-0.5 text-[5.5px] font-semibold text-white">
              Get Started
            </span>
            <span className="rounded-md border border-brand-softer px-1.5 py-0.5 text-[5.5px] font-medium text-brand">
              Learn More
            </span>
          </div>
        </div>
        {/* growth chart */}
        <svg viewBox="0 0 90 52" className="w-full" aria-hidden="true">
          <rect x="8" y="34" width="9" height="14" rx="1.5" fill="#BFDBFE" />
          <rect x="22" y="28" width="9" height="20" rx="1.5" fill="#93C5FD" />
          <rect x="36" y="22" width="9" height="26" rx="1.5" fill="#60A5FA" />
          <rect x="50" y="14" width="9" height="34" rx="1.5" fill="#3B82F6" />
          <rect x="64" y="6" width="9" height="42" rx="1.5" fill="#2563EB" />
          <path
            d="M6 40 C 26 36, 44 26, 66 12 L 80 4"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M80 4 l-7 0.5 4.5 5.5 z" fill="#2563EB" />
        </svg>
      </div>

      {/* feature icons */}
      <div className="grid grid-cols-4 gap-1 px-3 pb-2">
        {[
          { Icon: Rocket, label: "Innovative" },
          { Icon: ShieldCheck, label: "Reliable" },
          { Icon: Users, label: "Customer Focused" },
          { Icon: BarChart3, label: "Measurable" },
        ].map(({ Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-0.5 text-center">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-soft">
              <Icon className="h-2.5 w-2.5 text-brand" />
            </span>
            <span className="text-[5px] font-semibold text-ink">{label}</span>
          </div>
        ))}
      </div>

      {/* stat band */}
      <div className="grid grid-cols-3 gap-1 bg-brand px-3 py-2 text-center text-white">
        {[
          { stat: "300%", label: "Increase in Leads" },
          { stat: "50%", label: "Time Saved" },
          { stat: "98%", label: "Client Satisfaction" },
        ].map(({ stat, label }) => (
          <div key={label}>
            <p className="flex items-center justify-center gap-0.5 text-[9px] font-extrabold">
              <TrendingUp className="h-2 w-2" /> {stat}
            </p>
            <p className="text-[5px] text-blue-100">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Verdict({ good, items }: { good: boolean; items: string[] }) {
  return (
    <ul className="mt-4 space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2 text-sm text-muted">
          {good ? (
            <Check className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          ) : (
            <X className="h-4 w-4 shrink-0 text-rose-500" aria-hidden="true" />
          )}
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function BeforeAfter() {
  return (
    <div className="relative grid gap-12 sm:grid-cols-2 sm:gap-10">
      {/* VS badge (desktop) */}
      <span
        className="absolute left-1/2 top-[38%] z-10 hidden h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-sm font-extrabold text-ink shadow-lifted sm:flex"
        aria-hidden="true"
      >
        VS.
      </span>

      <div>
        <div className="mb-4 text-center">
          <h3 className="font-display text-xl font-bold tracking-tight text-slate-500">
            OLD WEBSITE
          </h3>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            Outdated. Cluttered. Hard to navigate.
          </p>
        </div>
        <OldSite />
        <Verdict
          good={false}
          items={[
            "Slow to load, dated design",
            "Unreadable on phones",
            "Invisible on Google",
          ]}
        />
      </div>

      <div>
        <div className="mb-4 text-center">
          <h3 className="font-display text-xl font-bold tracking-tight text-brand">
            NEW WEBSITE
          </h3>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep/70">
            Modern. Clean. Built for growth.
          </p>
        </div>
        <NewSite />
        <Verdict
          good
          items={[
            "Loads instantly on any device",
            "Mobile-first, easy to call",
            "Built to rank on Google",
          ]}
        />
      </div>
    </div>
  );
}
