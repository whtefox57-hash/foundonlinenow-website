/**
 * Laptop + phone showing the same site — answers the silent
 * "does it work on phones?" question. HTML/CSS recreation of the
 * "Apexion" responsive asset: crisp, weightless, and obviously the
 * same page on both devices.
 */

function MiniChart() {
  return (
    <svg viewBox="0 0 100 34" className="h-auto w-full" aria-hidden="true">
      <path
        d="M0 28 C12 26, 18 20, 30 22 S 50 10, 62 13 S 84 4, 100 7 L100 34 L0 34 Z"
        fill="#DBEAFE"
      />
      <path
        d="M0 28 C12 26, 18 20, 30 22 S 50 10, 62 13 S 84 4, 100 7"
        fill="none"
        stroke="#2563EB"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MiniPage({ compact = false }: { compact?: boolean }) {
  return (
    <div className="bg-white">
      {/* mini nav */}
      <div className="flex items-center justify-between border-b border-slate-100 px-3 py-1.5">
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-sm bg-brand" />
          <span className="text-[6px] font-bold text-ink">Apexion</span>
        </span>
        {compact ? (
          <span className="space-y-[2px]">
            <span className="block h-px w-2.5 bg-slate-400" />
            <span className="block h-px w-2.5 bg-slate-400" />
          </span>
        ) : (
          <span className="flex items-center gap-2 text-[5px] text-muted">
            <span>Solutions</span>
            <span>Services</span>
            <span>Pricing</span>
            <span className="rounded-full bg-brand px-1.5 py-0.5 font-semibold text-white">
              Get Started
            </span>
          </span>
        )}
      </div>

      <div
        className={`gap-3 px-3 py-2.5 ${
          compact ? "flex flex-col" : "grid grid-cols-2 items-center"
        }`}
      >
        <div>
          <p className="text-[8px] font-extrabold leading-tight text-ink">
            Powering Growth.
            <br />
            <span className="text-brand">Delivering Results.</span>
          </p>
          <p className="mt-1 text-[5px] leading-relaxed text-muted">
            Automate workflows, unlock insights, and scale with confidence.
          </p>
          <div className="mt-1.5 flex gap-1">
            <span className="rounded-full bg-brand px-1.5 py-0.5 text-[5px] font-semibold text-white">
              Get Started →
            </span>
            <span className="rounded-full border border-slate-200 px-1.5 py-0.5 text-[5px] font-medium text-ink">
              Learn More
            </span>
          </div>
        </div>

        <div className="rounded-md border border-slate-100 p-1.5 shadow-soft">
          <div className="flex items-baseline justify-between">
            <span className="text-[5px] font-semibold text-ink">
              Performance
            </span>
            <span className="text-[5px] font-bold text-emerald-600">
              +24.6%
            </span>
          </div>
          <MiniChart />
          <div className="mt-1 grid grid-cols-2 gap-1">
            <span className="rounded bg-canvas px-1 py-0.5">
              <span className="block text-[4.5px] text-muted">Revenue</span>
              <span className="block text-[6px] font-bold text-ink">
                $118,240
              </span>
            </span>
            <span className="rounded bg-canvas px-1 py-0.5">
              <span className="block text-[4.5px] text-muted">Customers</span>
              <span className="block text-[6px] font-bold text-ink">
                1,342
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ResponsiveMockup() {
  return (
    <div
      className="relative mx-auto w-full max-w-md pb-4 pr-10 sm:pr-14"
      aria-hidden="true"
    >
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-brand-soft/50 blur-2xl" />

      {/* laptop */}
      <div>
        <div className="overflow-hidden rounded-t-xl border-[6px] border-slate-800 bg-white shadow-card">
          <MiniPage />
        </div>
        <div className="relative -mx-4 h-2.5 rounded-b-lg bg-gradient-to-b from-slate-700 to-slate-800 shadow-md">
          <span className="absolute left-1/2 top-0 h-1 w-12 -translate-x-1/2 rounded-b bg-slate-600" />
        </div>
      </div>

      {/* phone */}
      <div className="absolute -bottom-1 right-0 w-[92px] overflow-hidden rounded-[1.1rem] border-4 border-slate-800 bg-white shadow-lifted sm:w-[104px]">
        <MiniPage compact />
      </div>
    </div>
  );
}
