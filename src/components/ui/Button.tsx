import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "invert";

const styles: Record<Variant, string> = {
  primary:
    "bg-accent text-white hover:bg-accent-600 shadow-[0_1px_0_rgba(255,255,255,0.12)_inset] border border-accent-600",
  secondary:
    "bg-navy-800 text-white border border-white/20 hover:border-white/35 hover:bg-navy-700",
  ghost: "bg-transparent text-white border border-white/25 hover:bg-white/10",
  invert: "bg-white text-navy hover:bg-white/90 border border-white",
};

const sizes = {
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.9375rem]",
};

type Common = {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
  size?: keyof typeof sizes;
};

export function Button({
  href,
  children,
  className,
  variant = "primary",
  size = "md",
  type = "button",
  disabled,
  onClick,
}: Common & { href?: string; type?: "button" | "submit"; disabled?: boolean; onClick?: () => void }) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-medium tracking-[-0.01em] transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60",
    styles[variant],
    sizes[size],
    className,
  );

  if (href) {
    if (href.startsWith("http")) {
      return (
        <a href={href} className={cls} target="_blank" rel="noreferrer">
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={cls} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}