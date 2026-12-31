import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { whyChooseUs } from "@/content/home";

const points = [
  { term: "Multiple services", detail: "One company" },
  { term: "One clear problem", detail: "Agreed scope" },
  { term: "Documented handover", detail: "You stay in control" },
];

// Mirrors the Showcase layout, with the image on the left.
export function AboutSection({ hideLink = false }: { hideLink?: boolean }) {
  return (
    <section
      className="border-t border-accent/25 bg-gradient-to-bl from-navy via-[#2a1205] to-navy py-3 sm:py-8 lg:py-5"
      aria-labelledby="why-title"
    >
      <div className="px-4 lg:px-6">
        <article className="grid overflow-hidden bg-navy lg:min-h-[min(28rem,calc(100svh-var(--header-h)-2.5rem))] lg:grid-cols-[6fr_5fr]">
          {/* The whole picture is shown; its top and bottom fade into the box, which may be taller. */}
          <div className="flex items-center bg-[#2a2a2a]">
            <Image
              src="/showcase/why-choose-us-tools.webp"
              alt="A pocket multi-tool labelled Xenon Digital Solutions, multiple services, one company. Its blades are AI automation, AI agents and chatbots, custom software, SEO and marketing, AI video editing and motion graphics."
              width={1600}
              height={888}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="h-auto w-full [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
            />
          </div>
          <div className="flex flex-col justify-center p-5 sm:p-8 lg:pl-10 lg:pr-[4.5rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Why Choose Us</p>
            <h2 id="why-title" className="mt-2 text-lg font-bold leading-7 text-white sm:text-2xl sm:leading-8">
              {whyChooseUs.title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/80">
              {whyChooseUs.text}
            </p>
            <dl className="mt-5 grid grid-cols-3 gap-4 border-t border-white/15 pt-5">
              {points.map((point) => (
                <div key={point.term} className="flex flex-col-reverse justify-end gap-1">
                  <dt className="text-xs leading-5 text-muted sm:text-sm">{point.term}</dt>
                  <dd className="text-sm font-bold leading-6 text-white sm:text-base">{point.detail}</dd>
                </div>
              ))}
            </dl>
            {hideLink ? null : (
              <Button href="/about" variant="primary" className="mt-6 w-full sm:w-fit">
                More About Us
              </Button>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
