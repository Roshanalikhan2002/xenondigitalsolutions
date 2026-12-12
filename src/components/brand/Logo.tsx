import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  return (
    <Link href="/" className={cn("group flex items-center gap-2.5", className)} aria-label="Xenon Digital Solutions home">
      <span className="relative flex h-9 w-9 items-center justify-center" aria-hidden>
        <svg viewBox="0 0 36 36" className="h-9 w-9">
          <rect width="36" height="36" rx="7" className={invert ? "fill-white" : "fill-navy"} />
          <path
            d="M10 10.5h4.2L18 16.2 21.8 10.5H26L20.1 19.2 26 25.5h-4.3L18 22.1 14.3 25.5H10l5.9-6.3L10 10.5Z"
            className={invert ? "fill-navy" : "fill-white"}
          />
          <circle cx="26.2" cy="9.8" r="1.6" className={invert ? "fill-accent" : "fill-cyan"} />
        </svg>
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span className={cn("text-[0.95rem] font-semibold tracking-tight", invert ? "text-white" : "text-navy")}>
          XENON
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] font-medium uppercase tracking-[0.16em]",
            invert ? "text-white/65" : "text-muted",
          )}
        >
          Digital Solutions
        </span>
      </span>
    </Link>
  );
}