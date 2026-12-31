import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** A picture card with a title. With `href` the whole card is a link. */
export function ImageCard({
  image,
  eyebrow,
  title,
  text,
  href,
}: {
  image: string;
  eyebrow?: string;
  title: string;
  text: string;
  href?: string;
}) {
  const cls = cn(
    "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-navy-800",
    "transition duration-300 ease-out hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_12px_40px_rgba(249,112,35,0.18)]",
  );
  const body = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{eyebrow}</p> : null}
        <h2 className="mt-2 flex items-start justify-between gap-3 text-lg font-semibold text-white">
          {title}
          {href ? <ArrowUpRight className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:rotate-45" aria-hidden /> : null}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
      </div>
    </>
  );

  return href ? (
    <Link href={href} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}
