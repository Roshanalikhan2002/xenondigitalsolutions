import { HeroLoopVideo } from "@/components/visuals/HeroLoopVideo";

export function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* A still frame paints with the page; the video fades in over it afterwards. */}
      <picture>
        <source media="(min-width: 1024px)" srcSet="/hero/hero-desktop.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero/hero-mobile.webp" alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      <HeroLoopVideo />
      <div className="absolute inset-0 bg-navy/10 lg:bg-navy/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/85 from-[8%] via-navy/40 to-transparent lg:from-navy/95 lg:via-navy/55 lg:to-navy/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-navy/20 lg:from-navy/75 lg:to-navy/40" />
    </div>
  );
}
