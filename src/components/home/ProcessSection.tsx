"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { howWeWork } from "@/content/home";
import { processSteps } from "@/lib/content";
import { cn } from "@/lib/utils";

// Short name on the circle and highlights for each step, in the same order as processSteps.
const extras = [
  { label: "Discover", icon: "/process/discover.webp", tags: ["Business Goals", "Constraints", "Problems To Solve"] },
  { label: "Plan", icon: "/process/plan.webp", tags: ["Requirements", "Users", "Success Criteria"] },
  { label: "Design", icon: "/process/design.webp", tags: ["User Journeys", "Wireframes", "Technical Design"] },
  { label: "Build", icon: "/process/build.webp", tags: ["Agreed Architecture", "Regular Reviews"] },
  { label: "Test", icon: "/process/test.webp", tags: ["Functionality", "Performance", "Security"] },
  { label: "Launch", icon: "/process/launch.webp", tags: ["Rollout Plan", "Documentation", "Ownership"] },
  { label: "Support", icon: "/process/support.webp", tags: ["Maintenance", "Improvements", "Scaling"] },
];

// Distance of the icons from the centre, as a percentage of the circle's box.
const RADIUS = 40;

function position(index: number) {
  const angle = (index / processSteps.length) * 2 * Math.PI - Math.PI / 2;
  // Rounded so the server and the browser print the same value.
  return {
    left: `${(50 + RADIUS * Math.cos(angle)).toFixed(3)}%`,
    top: `${(50 + RADIUS * Math.sin(angle)).toFixed(3)}%`,
  };
}

export function ProcessSection({ hideLink = false }: { hideLink?: boolean }) {
  const [active, setActive] = useState(0);

  return (
    <section id="how-we-work" className="section-pad overflow-hidden border-t border-accent/25 bg-navy">
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          title={howWeWork.title}
          description={howWeWork.text}
          align="center"
        />

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
            {/* The dotted ring and the glowing dot keep turning on their own. */}
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full animate-[spin_60s_linear_infinite]"
              aria-hidden
            >
              <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="#F97023" strokeOpacity="0.55" strokeWidth="0.35" strokeDasharray="3 2" />
            </svg>
            <div className="absolute inset-0 animate-[spin_14s_linear_infinite]" aria-hidden>
              <span
                className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_4px_rgba(249,112,35,0.55)]"
                style={{ top: `${50 - RADIUS}%` }}
              />
            </div>

            <div className="absolute left-1/2 top-1/2 flex h-[28%] w-[28%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-line bg-navy-800 text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-accent sm:text-base">One</span>
              <span className="mt-1 text-[0.65rem] uppercase tracking-[0.18em] text-muted sm:text-xs">Process</span>
            </div>

            {processSteps.map((step, index) => (
              <button
                key={step.number}
                type="button"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                aria-pressed={active === index}
                aria-controls="process-detail"
                className="group absolute h-[18%] w-[18%] -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={position(index)}
              >
                <span
                  className={cn(
                    "flex h-full w-full items-center justify-center rounded-full border-2 bg-navy-800 transition duration-300",
                    active === index
                      ? "scale-110 border-accent shadow-[0_0_24px_rgba(249,112,35,0.4)]"
                      : "border-line group-hover:border-accent",
                  )}
                >
                  {/* The step name below the circle already labels the button. */}
                  <Image src={extras[index].icon} alt="" width={96} height={96} className="h-[56%] w-[56%] object-contain" />
                </span>
                <span
                  className={cn(
                    "absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-[0.6rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 sm:text-xs",
                    active === index ? "text-accent" : "text-muted",
                  )}
                >
                  {extras[index].label}
                </span>
              </button>
            ))}
          </div>

          {/* All panels share one grid cell, so they cross-fade and the height never jumps. */}
          <div id="process-detail" className="grid">
            {processSteps.map((step, index) => (
              <div
                key={step.number}
                className={cn(
                  "col-start-1 row-start-1 transition-all duration-500 ease-out",
                  active === index ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0",
                )}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {step.number} · {extras[index].label}
                </p>
                <h3 className="display mt-4 text-3xl text-white sm:text-4xl">{step.title}</h3>
                <p className="mt-4 max-w-xl text-base leading-7 text-muted sm:text-lg">{step.description}</p>
                <ul className="mt-6 flex flex-wrap gap-3">
                  {extras[index].tags.map((tag) => (
                    <li key={tag} className="rounded-md border border-line bg-navy-800 px-4 py-2.5 text-sm text-white">
                      {tag}
                    </li>
                  ))}
                </ul>
                {hideLink ? null : (
                  <Link
                    href="/process"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-600"
                  >
                    See the full process <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
