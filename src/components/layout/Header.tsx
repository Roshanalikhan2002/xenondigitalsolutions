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

// Shared by links and the Services button so every item has the same box, font and baseline.
const navItem =
  "relative inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-md px-3 text-sm font-bold leading-none tracking-normal text-navy transition-colors hover:text-navy/70";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const megaId = useId();
  const megaRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);

  // Move focus into the drawer when it opens and back to the menu button when it closes.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      // The drawer is still "invisible" on the first frame, so focus just after.
      const timer = window.setTimeout(() => closeRef.current?.focus(), 50);
      return () => window.clearTimeout(timer);
    }
    if (wasOpen.current) toggleRef.current?.focus();
  }, [open]);

  // The drawer does not exist on desktop, so release the scroll lock if the window grows.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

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
    <header className="sticky top-0 z-50 overflow-x-clip bg-accent">
      <Container className="flex h-[var(--header-h)] items-center justify-between gap-4">
        <Logo />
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
                  className={navItem}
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
                  <div className="rounded-xl border border-line bg-navy-800 p-4 shadow-nav">
                    <p className="px-2 pb-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">
                      Capabilities
                    </p>
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                      {serviceNav.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          className="group rounded-lg px-3 py-3 transition-colors duration-300 ease-out hover:bg-navy-700"
                        >
                          <span className="block text-sm font-semibold text-white transition-colors duration-300 ease-out group-hover:text-accent group-focus-visible:text-accent">{service.title}</span>
                          <span className="mt-1 block text-sm leading-5 text-muted transition-colors duration-300 ease-out group-hover:text-accent group-focus-visible:text-accent">{service.description}</span>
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
                className={navItem}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {/* The header turns black just after this item, so the blend is anchored to it. */}
                {item.href === "/contact" ? <span className="header-blend header-blend-nav" aria-hidden /> : null}
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="relative isolate flex items-center justify-end gap-2 self-stretch lg:min-w-[10.875rem]">
          {/* Small screens have no nav, so the blend is anchored to the buttons on the right. */}
          <span className="header-blend lg:hidden" aria-hidden />
          <Button href="/contact" variant="primary" className="hidden sm:inline-flex !h-9 !px-4 !text-[0.8125rem] hover:!border-accent hover:!bg-navy-700 hover:!text-accent">
            Book a Consultation
          </Button>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/40 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </Container>
      {/* Mobile drawer. It stays mounted so it can slide both ways; "invisible" keeps it unfocusable once closed. */}
      <div
        className={cn(
          "fixed inset-0 z-50 h-dvh transition-[visibility] duration-300 lg:hidden",
          open ? "visible" : "invisible",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-black/60 transition-opacity duration-300 ease-out",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
          aria-hidden
        />
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={cn(
            "shimmer absolute inset-y-0 right-0 flex w-[min(20rem,85vw)] flex-col overflow-hidden bg-accent shadow-2xl [--shine:rgba(255,255,255,0.38)] transition-transform duration-300 ease-out",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between gap-3 border-b border-black/15 px-4">
            {/* Also closes the drawer when tapped on the home page, where the path does not change. */}
            <div onClick={() => setOpen(false)}>
              <Logo />
            </div>
            <button
              ref={closeRef}
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-navy/40 text-navy"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div
            className="flex flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-4 py-4"
            onClick={(event) => {
              // Also closes when the tapped link is the page you are already on.
              if ((event.target as HTMLElement).closest("a")) setOpen(false);
            }}
          >
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-md px-2 py-3 text-base font-bold text-navy">
                {item.label}
              </Link>
            ))}
            <p className="mt-2 px-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-navy/80">
              Services
            </p>
            {serviceNav.map((service) => (
              <Link key={service.href} href={service.href} className="rounded-md px-2 py-2.5 text-sm font-semibold text-navy">
                {service.title}
              </Link>
            ))}
            <Button href="/contact" variant="invert" className="mt-3 w-full shrink-0">
              Book a Consultation
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
