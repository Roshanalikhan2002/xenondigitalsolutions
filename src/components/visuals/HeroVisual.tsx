export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl" aria-hidden>
      <div className="absolute -left-6 top-8 hidden h-28 w-28 rounded-full bg-cyan/20 blur-2xl sm:block" />
      <div className="absolute -right-4 bottom-10 hidden h-32 w-32 rounded-full bg-accent/25 blur-2xl sm:block" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101A2C] shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <p className="text-[11px] font-medium tracking-wide text-white/55">Operations console</p>
        </div>
        <div className="grid gap-4 p-4 sm:grid-cols-5">
          <div className="space-y-3 sm:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/40">Workflows</p>
            {["Lead intake", "Knowledge retrieval", "Human review", "CRM update"].map((item, index) => (
              <div key={item} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/20 text-[10px] font-semibold text-cyan">
                  {index + 1}
                </span>
                <span className="text-xs text-white/80">{item}</span>
              </div>
            ))}
          </div>
          <div className="space-y-3 sm:col-span-3">
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/40">System map</p>
              <svg viewBox="0 0 280 130" className="mt-3 h-auto w-full">
                <line x1="40" y1="65" x2="140" y2="30" stroke="rgba(26,167,194,0.5)" strokeWidth="1.2" />
                <line x1="40" y1="65" x2="140" y2="100" stroke="rgba(31,111,235,0.5)" strokeWidth="1.2" />
                <line x1="140" y1="30" x2="240" y2="65" stroke="rgba(31,111,235,0.5)" strokeWidth="1.2" />
                <line x1="140" y1="100" x2="240" y2="65" stroke="rgba(26,167,194,0.45)" strokeWidth="1.2" />
                <circle cx="40" cy="65" r="14" fill="#1F6FEB" />
                <circle cx="140" cy="30" r="12" fill="#1AA7C2" />
                <circle cx="140" cy="100" r="12" fill="#2A3D5C" stroke="rgba(255,255,255,0.2)" />
                <circle cx="240" cy="65" r="14" fill="#1859C4" />
                <text x="40" y="68" textAnchor="middle" fill="white" fontSize="8">
                  CRM
                </text>
                <text x="140" y="34" textAnchor="middle" fill="white" fontSize="7">
                  AI
                </text>
                <text x="140" y="104" textAnchor="middle" fill="white" fontSize="7">
                  Web
                </text>
                <text x="240" y="68" textAnchor="middle" fill="white" fontSize="7">
                  Ops
                </text>
              </svg>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                ["Coverage", "Knowledge"],
                ["Queue", "Reviewed"],
                ["Status", "Stable"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-3">
                  <p className="text-[10px] uppercase tracking-wide text-white/40">{label}</p>
                  <p className="mt-1 text-sm font-medium text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
