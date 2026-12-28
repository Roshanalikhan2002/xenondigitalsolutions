import Image from "next/image";
import { Button } from "@/components/ui/Button";

const points = [
  { term: "Multiple services", detail: "One company" },
  { term: "One clear problem", detail: "Agreed scope" },
  { term: "Documented handover", detail: "You stay in control" },
];

// Mirrors the Showcase layout, with the image on the left.
export function AboutSection() {
  return (
    <section
      className="border-t border-accent/25 bg-gradient-to-bl from-navy via-[#2a1205] to-navy py-3 sm:py-8 lg:py-5"
      aria-labelledby="why-title"
    >
      <div className="px-4 lg:px-6">
        <article className="grid overflow-hidden bg-navy lg:min-h-[min(28rem,calc(100svh-var(--header-h)-2.5rem))] lg:grid-cols-[6fr_5fr]">
          {/* object-contain keeps the text inside the picture from being cropped. */}
          <div className="relative aspect-video bg-[#d9cdbd] lg:aspect-auto">
            <Image
              src="/showcase/why-choose-us.webp"
              alt="Why choose Xenon Digital Solutions? An open case showing services including AI automation, AI agents and chatbots, web application development, SEO and digital marketing, AI video editing and motion graphics."
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-contain"
            />
          </div>
          <div className="flex flex-col justify-center p-5 sm:p-8 lg:pl-10 lg:pr-[4.5rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Why Choose Us</p>
            <h2 id="why-title" className="mt-2 text-lg font-bold leading-7 text-white sm:text-2xl sm:leading-8">
              One Company For Your Software And Your Growth
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/80">
              No juggling separate vendors. We build your AI automation, chatbots and custom software, then help
              customers find you with SEO, marketing, video and motion, so every part works toward the same goal.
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
