import { Check, X } from "lucide-react";

/**
 * Before/after website comparison — the "I need this" trigger.
 * Left: a dated, cluttered site. Right: the fast, modern rebuild.
 */

function Frame({
  label,
  labelClass,
  children,
}: {
  label: string;
  labelClass: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <span
        className={`absolute -top-3 left-5 z-10 rounded-full px-3 py-1 text-xs font-bold text-white shadow-soft ${labelClass}`}
      >
        {label}
      </span>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
        <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
        </div>
        {children}
      </div>
    </div>
  );
}

function Verdict({
  good,
  items,
}: {
  good: boolean;
  items: string[];
}) {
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
    <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
      {/* BEFORE — dated and cluttered */}
      <div>
        <Frame label="Before" labelClass="bg-slate-600">
          <div className="bg-[#FBF8EE] p-3" aria-hidden="true">
            <div className="bg-[#1e3a5f] py-2 text-center font-serif text-[10px] font-bold tracking-wide text-[#f5e9b8]">
              WELCOME TO OUR WEBSITE!!!
            </div>
            <div className="mt-1 h-1 w-full bg-gradient-to-r from-red-400 via-yellow-400 to-green-400" />
            <div className="mt-2 flex gap-2">
              <div className="w-1/3 space-y-1 border border-slate-300 p-1.5">
                <div className="h-1.5 w-full bg-blue-800/60 underline" />
                <div className="h-1.5 w-5/6 bg-blue-800/60" />
                <div className="h-1.5 w-full bg-blue-800/60" />
                <div className="h-1.5 w-4/6 bg-blue-800/60" />
              </div>
              <div className="flex-1 space-y-1">
                {[...Array(7)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 bg-slate-400/70 ${
                      i % 3 === 2 ? "w-11/12" : "w-full"
                    }`}
                  />
                ))}
                <div className="mt-1.5 border border-slate-400 p-1 text-center font-serif text-[7px] italic text-slate-500">
                  Click here to enter site
                </div>
              </div>
            </div>
            <p className="mt-2 text-center font-serif text-[6px] italic text-slate-400">
              Best viewed at 800×600 · Last updated 2011
            </p>
          </div>
        </Frame>
        <Verdict
          good={false}
          items={[
            "Slow to load, dated design",
            "Unreadable on phones",
            "Invisible on Google",
          ]}
        />
      </div>

      {/* AFTER — fast and modern */}
      <div>
        <Frame label="After" labelClass="bg-brand">
          <div className="p-3" aria-hidden="true">
            <div className="flex items-center justify-between px-1 py-1">
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                <span className="text-[8px] font-bold text-ink">
                  Summit Landscape
                </span>
              </span>
              <span className="rounded-full bg-brand px-2 py-0.5 text-[6.5px] font-semibold text-white">
                Free Estimate
              </span>
            </div>
            <div className="mt-1 rounded-lg bg-gradient-to-br from-emerald-700 to-emerald-900 p-3">
              <p className="text-[11px] font-extrabold leading-tight text-white">
                Denver&apos;s Trusted
                <br />
                Landscaping Team
              </p>
              <span className="mt-1.5 inline-block rounded-full bg-white px-2 py-0.5 text-[6.5px] font-bold text-emerald-800">
                Get a Free Estimate →
              </span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {["Lawn Care", "Hardscapes", "Design"].map((s) => (
                <div
                  key={s}
                  className="rounded-md border border-slate-100 p-1.5 text-center shadow-soft"
                >
                  <span className="mx-auto mb-1 block h-2.5 w-2.5 rounded-full bg-brand-soft" />
                  <span className="text-[6.5px] font-semibold text-ink">
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Frame>
        <Verdict
          good
          items={[
            "Loads instantly on any device",
            "Mobile-first, easy to call",
            'Built to rank for "landscaper near me"',
          ]}
        />
      </div>
    </div>
  );
}
