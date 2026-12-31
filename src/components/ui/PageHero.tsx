import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  image,
  imageAlt = "",
  contain = false,
  wide = false,
  children,
}: {
  eyebrow?: string;
  title: string;
  /** The last words of the title, shown in orange. */
  highlight?: string;
  description: string;
  image?: string;
  imageAlt?: string;
  /** For transparent pictures that must not be cropped. */
  contain?: boolean;
  /** A 16:9 box, for pictures whose sides would be cut at 16:10. */
  wide?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden border-b border-accent/25 bg-gradient-to-br from-navy via-[#2a1205] to-navy text-white">
      <Container className={cn("grid items-center gap-10 py-12 sm:py-16", image && "lg:grid-cols-2 lg:gap-14")}>
        <div>
          {eyebrow ? (
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden />
              {eyebrow}
            </p>
          ) : null}
          <h1 className="display mt-5 max-w-3xl text-4xl [text-wrap:balance] sm:text-5xl lg:text-[3.35rem]">
            {title}
            {highlight ? <span className="text-accent"> {highlight}</span> : null}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">{description}</p>
          {children ? <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div> : null}
        </div>
        {image ? (
          <div
            className={cn(
              "relative w-full",
              wide ? "aspect-video" : "aspect-[16/10]",
              !contain &&
                "overflow-hidden rounded-3xl border border-accent/30 shadow-[0_0_70px_rgba(249,112,35,0.25)] transition-transform duration-500 ease-out lg:rotate-2 lg:hover:rotate-0",
            )}
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className={contain ? "object-contain" : "object-cover"}
            />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
