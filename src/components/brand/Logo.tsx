import Image from "next/image";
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
      <Image src="/logo.svg" alt="" width={40} height={40} className="h-10 w-10 shrink-0" priority unoptimized />
      <span className="flex min-w-0 flex-col leading-none">
        <span className={cn("text-[0.95rem] tracking-tight", invert ? "font-semibold text-white" : "font-extrabold text-navy")}>
          XENON
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] uppercase tracking-[0.16em]",
            invert ? "font-medium text-white/90" : "font-bold text-navy/80",
          )}
        >
          Digital Solutions
        </span>
      </span>
    </Link>
  );
}