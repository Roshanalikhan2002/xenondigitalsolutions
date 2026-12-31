import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { closing } from "@/content/home";
import { cn } from "@/lib/utils";

export function ClosingSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className="bg-navy px-4 py-10 lg:px-6 lg:py-14" aria-labelledby="closing-title">
      <div
        className={cn(
          "rounded-3xl border border-line bg-navy-800 bg-[radial-gradient(ellipse_at_top,rgba(249,112,35,0.22),transparent_65%)] px-5 text-center sm:px-10",
          compact ? "py-12 lg:py-16" : "py-16 lg:py-24",
        )}
      >
        <p className="flex items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.28em] text-accent">
          <span className="hidden h-px w-10 bg-accent sm:block" aria-hidden />
          Software That Earns Its Place
        </p>
        <h2 id="closing-title" className="display mx-auto mt-6 max-w-4xl text-3xl text-white sm:text-5xl lg:text-[3.35rem] [text-wrap:balance]">
          {closing.title}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
          {closing.text}
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={closing.primary.href} variant="primary" size="lg" className="shimmer cta-pulse group relative gap-2 overflow-hidden !transition duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:brightness-110 active:scale-100 [--shine:rgba(255,255,255,0.45)]">
            {closing.primary.label} <span className="transition-transform duration-300 group-hover:translate-x-1.5">
              <ArrowRight className="cta-arrow h-4 w-4" aria-hidden />
            </span>
          </Button>
          <Button href="/services" variant="secondary" size="lg" className="hover:!border-accent hover:!text-accent">
            Explore Our Services
          </Button>
        </div>
      </div>
    </section>
  );
}
