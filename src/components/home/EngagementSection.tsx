"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { clientExpectations } from "@/content/home";
import { cn } from "@/lib/utils";

const points = [
  {
    image: "/engagement/start-with-one-workflow.webp",
    title: "Start With One Workflow",
    description:
      "Pick the task that costs your team the most time. We solve that first, so you can judge the result before taking on more.",
  },
  {
    image: "/engagement/agree-the-scope.webp",
    title: "Agree The Scope First",
    description:
      "What we will build, what we will not, and how success is judged are written down before the work begins.",
  },
  {
    image: "/engagement/see-progress.webp",
    title: "See Progress As It Happens",
    description:
      "You review working screens and drafts along the way, so changes are raised early instead of after launch.",
  },
  {
    image: "/engagement/people-check-ai.webp",
    title: "People Check The AI",
    description:
      "Where a wrong answer would matter, a person reviews the output before it reaches your customers.",
  },
  {
    image: "/engagement/stay-in-control.webp",
    title: "Stay In Control",
    description:
      "You receive documentation and a clear handover, so your team knows how the system works and who owns it.",
  },
];

// On desktop the heading stays put while the cards scroll past it.
export function EngagementSection() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  // Highlight whichever card is crossing the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    list.current?.querySelectorAll("li").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="working-with-us" className="section-pad border-t border-accent/25 bg-navy">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+5rem)]">
            <SectionHeading
              eyebrow="Working With Us"
              title="What To Expect As A Client"
              description={clientExpectations.text}
            />
            <Button href="/contact" variant="secondary" className="mt-8 hover:!border-accent hover:!text-accent">
              Talk about your project
            </Button>
          </div>
        </div>
        <ol ref={list} className="space-y-6 lg:col-span-7">
          {points.map((point, index) => (
            <li
              key={point.title}
              data-index={index}
              className={cn(
                "relative grid items-center gap-6 overflow-hidden rounded-xl border bg-navy-800 p-6 transition-colors duration-300 sm:grid-cols-[1fr_13rem] sm:p-8 lg:min-h-[17rem]",
                active === index ? "border-accent/50" : "border-line",
              )}
            >
              <span
                className={cn(
                  "absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-accent to-accent-600 transition-opacity duration-300",
                  active === index ? "opacity-100" : "opacity-0",
                )}
                aria-hidden
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">0{index + 1}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{point.title}</h3>
                <p className="mt-3 text-[1.05rem] leading-7 text-muted">{point.description}</p>
              </div>
              {/* The picture repeats the card text, so it needs no description. */}
              <Image
                src={point.image}
                alt=""
                width={900}
                height={675}
                sizes="(min-width: 640px) 13rem, 100vw"
                className="h-auto w-full rounded-lg"
              />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
