"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faq } from "@/content/home";
import { cn } from "@/lib/utils";

// Built from the same list as the visible questions, so the two always match.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

/* Closed until clicked. The row grows from no height to its own, which a plain <details> cannot animate. */
function Question({ id, question, answer }: { id: string; question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="group flex w-full items-start justify-between gap-4 py-5 text-left text-base font-semibold text-white"
        >
          <span className="group-hover:text-accent">{question}</span>
          {/* Turns anticlockwise into a cross. */}
          <Plus className={cn("h-5 w-5 shrink-0 text-accent transition-transform duration-300 ease-out", open && "-rotate-[135deg]")} aria-hidden />
        </button>
      </h3>
      {/* "invisible" keeps a closed answer away from screen readers once it has slid shut. */}
      <div
        id={id}
        className={cn(
          "grid transition-all duration-300 ease-out",
          open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-sm leading-6 text-muted sm:text-[0.975rem]">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function FaqSection() {
  return (
    <section className="section-pad border-t border-accent/25 bg-paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      {/* The wider right padding on desktop keeps the chat robot off the accordion. */}
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12 lg:pr-28 xl:pr-28">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={faq.label} title={faq.title} />
        </div>
        <div className="divide-y divide-line border-y border-line lg:col-span-7">
          {faq.items.map((item, index) => (
            <Question key={item.question} id={`faq-answer-${index}`} {...item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
