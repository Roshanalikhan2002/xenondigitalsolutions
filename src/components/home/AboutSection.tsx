import { Button } from "@/components/ui/Button";

const points = [
  { term: "Primary market", detail: "United States" },
  { term: "Also serving", detail: "Worldwide" },
  { term: "Focus", detail: "AI and software" },
];

// Mirrors the Showcase layout, with the image area on the left.
export function AboutSection() {
  return (
    <section
      className="border-t border-accent/25 bg-gradient-to-bl from-navy via-[#2a1205] to-navy py-3 sm:py-8 lg:py-5"
      aria-labelledby="about-title"
    >
      <div className="px-4 lg:px-6">
        <article className="grid overflow-hidden bg-navy lg:min-h-[min(28rem,calc(100svh-var(--header-h)-2.5rem))] lg:grid-cols-[6fr_5fr]">
          {/* Image area, left empty for now. Above the text on mobile. */}
          <div className="relative aspect-video bg-navy-800 lg:aspect-auto" />
          <div className="flex flex-col justify-center p-5 sm:p-8 lg:pl-10 lg:pr-[4.5rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">About Us</p>
            <h2 id="about-title" className="mt-2 text-lg font-bold leading-7 text-white sm:text-2xl sm:leading-8">
              A Technology Partner For Businesses That Need Systems That Work
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/80">
              Xenon Digital Solutions helps companies automate operations, commission custom software and grow a
              credible digital presence. We work as a compact studio: discovery is thorough, recommendations are
              specific and delivery is documented.
            </p>
            <dl className="mt-5 grid grid-cols-3 gap-4 border-t border-white/15 pt-5">
              {points.map((point) => (
                <div key={point.term} className="flex flex-col-reverse justify-end gap-1">
                  <dt className="text-xs leading-5 text-muted sm:text-sm">{point.term}</dt>
                  <dd className="text-sm font-bold leading-6 text-white sm:text-base">{point.detail}</dd>
                </div>
              ))}
            </dl>
            <Button href="/about" variant="primary" className="mt-6 w-full sm:w-fit">
              More About Us
            </Button>
          </div>
        </article>
      </div>
    </section>
  );
}
