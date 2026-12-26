import Image from "next/image";

export function Showcase() {
  return (
    <section
      className="border-t border-accent/25 bg-gradient-to-br from-navy via-[#2a1205] to-navy py-3 sm:py-8 lg:py-5"
      aria-labelledby="showcase-title"
    >
      {/* Deliberately wider than the page container: only a slim gutter on each side. */}
      <div className="px-4 lg:px-6">
        <article className="grid overflow-hidden bg-navy lg:min-h-[min(28rem,calc(100svh-var(--header-h)-2.5rem))] lg:grid-cols-[5fr_6fr]">
          {/* First on mobile, right-hand side on desktop. The PNG has a transparent background. */}
          <div className="relative aspect-video lg:order-2 lg:aspect-auto">
            <Image
              src="/showcase/make-it-move-cutout.png"
              alt="A designer animating a “Make it move” composition on a large screen"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-contain"
            />
          </div>
          <div className="flex flex-col justify-center p-5 sm:p-8 lg:pl-[4.5rem] lg:pr-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Concept project</p>
            <h2 id="showcase-title" className="mt-2 text-lg font-bold leading-7 text-white sm:text-2xl sm:leading-8">
              Atlas Commerce Studio – A Storefront Where Products Are Easy To Find
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/80">
              A concept storefront built around clear merchandising and fast product discovery. Structured collections,
              refined product pages, editorial storytelling and a short path to checkout work together as one system.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
