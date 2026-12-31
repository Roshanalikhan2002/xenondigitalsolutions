import Image from "next/image";
import { cn } from "@/lib/utils";

/** The homepage banner: picture on one side, text on the other. */
export function SplitBanner({
  eyebrow,
  title,
  text,
  image,
  imageAlt = "",
  flip = false,
  contain = false,
  children,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  imageAlt?: string;
  /** Puts the picture on the right on desktop. */
  flip?: boolean;
  /** For transparent pictures that must not be cropped. */
  contain?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-t border-accent/25 bg-gradient-to-br from-navy via-[#2a1205] to-navy px-4 py-4 sm:py-8 lg:px-6">
      <article className="grid overflow-hidden rounded-3xl bg-navy lg:grid-cols-2">
        <div className={cn("relative aspect-[4/3] lg:aspect-auto lg:min-h-[26rem]", flip && "lg:order-2")}>
          <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className={contain ? "object-contain" : "object-cover"} />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:px-16">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{eyebrow}</p>
          <h2 className="display mt-3 text-2xl text-white sm:text-3xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-muted">{text}</p>
          {children}
        </div>
      </article>
    </section>
  );
}
