"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { solutions } from "@/content/home";
import { cn } from "@/lib/utils";

type Tab = (typeof solutions.tabs)[number];

function Details({ tab }: { tab: Tab }) {
  return (
    <div className="grid items-center gap-6 xl:grid-cols-[7fr_5fr] xl:gap-10">
      <ImageSlot {...tab.image} sizes="(min-width: 1280px) 45vw, (min-width: 1024px) 65vw, 100vw" />
      <div>
        <h3 className="hidden text-2xl font-semibold tracking-tight text-white lg:block">{tab.name}</h3>
        <p className="text-base leading-7 text-muted lg:mt-3 lg:text-[1.05rem]">{tab.text}</p>
        <ul className="mt-5 space-y-3">
          {tab.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3 text-sm leading-6 text-white">
              <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
              {bullet}
            </li>
          ))}
        </ul>
        {/* Kept at the left, clear of the chat robot in the lower right corner. */}
        <Button href="/contact" className="mt-6">
          {solutions.action}
        </Button>
      </div>
    </div>
  );
}

export function SolutionsSection() {
  const [active, setActive] = useState(0);
  // The accordion on small screens can also close every item.
  const [openItem, setOpenItem] = useState(0);

  // Arrow, Home and End keys move between tabs.
  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const count = solutions.tabs.length;
    const next = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: count - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const index = (next + count) % count;
    setActive(index);
    document.getElementById(`solution-tab-${solutions.tabs[index].id}`)?.focus();
  }

  return (
    <section id="solutions" className="section-pad scroll-mt-[var(--header-h)] border-t border-accent/25 bg-navy">
      <Container>
        <SectionHeading eyebrow={solutions.label} title={solutions.title} description={solutions.text} />

        <div className="mt-10 hidden gap-10 lg:grid lg:grid-cols-[17rem_1fr]">
          <div role="tablist" aria-orientation="vertical" aria-label={solutions.label} className="flex flex-col gap-3" onKeyDown={onKeyDown}>
            {solutions.tabs.map((tab, index) => (
              <button
                key={tab.id}
                id={`solution-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={active === index}
                aria-controls={`solution-panel-${tab.id}`}
                tabIndex={active === index ? 0 : -1}
                onClick={() => setActive(index)}
                className={cn(
                  "rounded-xl border px-5 py-4 text-left text-base font-semibold transition-colors duration-300",
                  active === index ? "border-accent/50 bg-navy-800 text-accent" : "border-line text-white hover:border-accent",
                )}
              >
                {tab.name}
              </button>
            ))}
          </div>
          {solutions.tabs.map((tab, index) => (
            <div
              key={tab.id}
              id={`solution-panel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`solution-tab-${tab.id}`}
              hidden={active !== index}
              className="rounded-2xl border border-line bg-navy-700 p-6 shadow-card xl:p-8"
            >
              <Details tab={tab} />
            </div>
          ))}
        </div>

        <div className="mt-8 space-y-3 lg:hidden">
          {solutions.tabs.map((tab, index) => {
            const open = openItem === index;
            return (
              <div key={tab.id} className={cn("overflow-hidden rounded-xl border bg-navy-700", open ? "border-accent/50" : "border-line")}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`solution-item-${tab.id}`}
                    onClick={() => setOpenItem(open ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-white"
                  >
                    {tab.name}
                    <ChevronDown className={cn("h-5 w-5 shrink-0 text-accent transition-transform duration-300", open && "rotate-180")} aria-hidden />
                  </button>
                </h3>
                <div id={`solution-item-${tab.id}`} hidden={!open} className="px-5 pb-5">
                  <Details tab={tab} />
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
