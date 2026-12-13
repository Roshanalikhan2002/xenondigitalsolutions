"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { nav, serviceNav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const megaId = useId();
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMega(false);
        setOpen(false);
      }
    }
    function onClick(event: MouseEvent) {
      if (megaRef.current && !megaRef.current.contains(event.target as Node)) {
        setMega(false);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-black/20 bg-accent">
      <Container className="flex h-[var(--header-h)] items-center justify-between gap-4">
        <Logo invert />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) =>
            "mega" in item && item.mega ? (
              <div
                key={item.href}
                className="relative"
                ref={megaRef}
                onMouseEnter={() => setMega(true)}
                onMouseLeave={() => setMega(false)}
              >
                <button
                  type="button"
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white",
                    (pathname.startsWith("/services") || mega) && "text-white",
                  )}
                  aria-expanded={mega}
                  aria-controls={megaId}
                  onClick={() => setMega(true)}
                  onFocus={() => setMega(true)}
                >
                  {item.label}
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", mega && "rotate-180")} aria-hidden />
                </button>
                {mega ? (
                  <div
                    id={megaId}
                    className="absolute left-1/2 top-full z-50 w-[min(46rem,calc(100vw-2rem))] -translate-x-1/2 pt-2"
                  >
                  <div className="rounded-xl border border-line bg-white p-4 shadow-nav">
                    <p className="px-2 pb-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">
                      Capabilities
                    </p>
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                      {serviceNav.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          className="rounded-lg px-3 py-3 transition-colors hover:bg-paper"
                        >
                          <span className="block text-sm font-semibold text-navy">{service.title}</span>
                          <span className="mt-1 block text-sm leading-5 text-muted">{service.description}</span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-2 border-t border-line px-2 pt-3">
                      <Link href="/services" className="text-sm font-medium text-accent hover:text-accent-600">
                        View all services
                      </Link>
                    </div>
                  </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white",
                  pathname === item.href && "text-white",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <Button href="/contact" variant="invert" className="hidden min-[380px]:inline-flex h-10 px-3 text-xs sm:h-11 sm:px-5 sm:text-sm">
            <span className="sm:hidden">Consult</span>
            <span className="hidden sm:inline">Book a Consultation</span>
          </Button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/35 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>
      {open ? (
        <div id="mobile-nav" className="border-t border-black/15 bg-accent lg:hidden">
          <Container className="flex max-h-[calc(100dvh-var(--header-h))] flex-col gap-1 overflow-y-auto py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-2 py-3 text-base font-medium text-white"
              >
                {item.label}
              </Link>
            ))}
            <p className="mt-2 px-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/70">
              Services
            </p>
            {serviceNav.map((service) => (
              <Link key={service.href} href={service.href} className="rounded-md px-2 py-2.5 text-sm text-white/85">
                {service.title}
              </Link>
            ))}
            <Button href="/contact" variant="invert" className="mt-3 w-full">
              Book a Consultation
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
