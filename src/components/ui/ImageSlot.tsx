import Image from "next/image";
import type { HomeImage } from "@/content/homepage-images";
import { cn } from "@/lib/utils";

/** An image at a fixed ratio. Without a file it holds the same space, so the layout never shifts. */
export function ImageSlot({ id, src, alt, ratio, sizes = "100vw", className }: HomeImage & { sizes?: string; className?: string }) {
  const showLabel = process.env.NODE_ENV !== "production";
  const [width, height] = ratio;

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-2xl bg-navy-800",
        !src && "border border-dashed border-accent/35",
        className,
      )}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      ) : showLabel ? (
        <span className="absolute inset-0 flex items-center justify-center p-2 text-center text-xs text-muted">
          {id} · {width} × {height}
        </span>
      ) : null}
    </div>
  );
}
