import { HeroLoopVideo } from "@/components/visuals/HeroLoopVideo";

export function HeroBackdrop() {
  return (
    <div className="hero-stage pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <HeroLoopVideo />
      <div className="hero-drift absolute -inset-[8%] grid grid-cols-2 gap-4 opacity-[0.28] sm:grid-cols-3 sm:opacity-40 lg:hidden">
        <Board title="Platform build" caption="Software">
          <div className="space-y-2">
            <div className="h-2 w-3/5 rounded bg-white/35" />
            <div className="h-2 w-4/5 rounded bg-white/15" />
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="h-14 rounded bg-accent/50" />
              <div className="h-14 rounded bg-white/10" />
              <div className="h-14 rounded bg-cyan/40" />
            </div>
            <div className="h-16 rounded border border-white/10 bg-white/5" />
          </div>
        </Board>
        <Board title="Search visibility" caption="SEO">
          <div className="space-y-2">
            {["Brand queries", "Service pages", "Local intent"].map((row, i) => (
              <div key={row} className="flex items-center justify-between rounded bg-white/10 px-2 py-2">
                <span className="text-[10px] text-white/75">{row}</span>
                <span className="text-[10px] text-cyan">{["04", "12", "08"][i]}</span>
              </div>
            ))}
          </div>
        </Board>
        <Board title="Campaign system" caption="Marketing">
          <div className="grid grid-cols-2 gap-2">
            <div className="h-20 rounded bg-gradient-to-br from-accent/60 to-navy-700" />
            <div className="h-20 rounded bg-white/10" />
            <div className="col-span-2 h-8 rounded bg-white/10" />
          </div>
        </Board>
        <Board title="Edit timeline" caption="Video">
          <div className="space-y-2">
            <div className="relative h-16 overflow-hidden rounded bg-black/30">
              <div className="absolute inset-y-0 left-[38%] w-px bg-cyan" />
              <div className="mt-6 h-3 w-4/5 rounded-sm bg-accent/70" />
              <div className="mt-1 h-3 w-3/5 rounded-sm bg-white/25" />
            </div>
            <div className="flex gap-1">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-8 flex-1 rounded-sm bg-white/10" />
              ))}
            </div>
          </div>
        </Board>
        <Board title="Brand system" caption="Graphics">
          <div className="flex gap-2">
            <div className="h-16 w-16 rounded bg-white" />
            <div className="h-16 w-16 rounded bg-cyan" />
            <div className="h-16 w-16 rounded bg-accent" />
            <div className="h-16 flex-1 rounded border border-white/15" />
          </div>
          <p className="mt-3 text-lg font-semibold tracking-tight text-white">Aa</p>
          <p className="text-[10px] tracking-[0.2em] text-white/50">TYPE · LAYOUT · IDENTITY</p>
        </Board>
        <Board title="Product interface" caption="Software">
          <div className="rounded border border-white/10 bg-white/5 p-3">
            <div className="mb-2 h-2 w-24 rounded bg-white/30" />
            <div className="grid grid-cols-4 gap-1">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-8 rounded bg-white/10" />
              ))}
            </div>
          </div>
        </Board>
      </div>
      <div className="absolute inset-0 bg-navy/60 lg:bg-navy/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy from-[8%] via-navy/92 to-navy/50 lg:from-navy/95 lg:via-navy/55 lg:to-navy/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/55 lg:from-navy/75 lg:to-navy/40" />
    </div>
  );
}

function Board({
  title,
  caption,
  children,
}: {
  title: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#132033]/90 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan">{caption}</p>
      <p className="mt-1 text-sm font-medium text-white">{title}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}
