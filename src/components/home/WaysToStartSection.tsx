import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { waysToStart } from "@/content/home";

export function WaysToStartSection() {
  return (
    <section className="section-pad border-t border-accent/25 bg-paper">
      {/* The wider side padding on desktop keeps the chat robot off the cards. */}
      <Container className="lg:px-28 xl:px-28">
        <SectionHeading eyebrow={waysToStart.label} title={waysToStart.title} description={waysToStart.text} align="center" />
        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {waysToStart.options.map((option, index) => (
            <li
              key={option.name}
              className="flex flex-col rounded-xl border border-line bg-navy-800 p-6 transition-colors duration-300 hover:border-accent/50 sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">0{index + 1}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{option.name}</h3>
              <p className="mb-6 mt-3 text-[1.05rem] leading-7 text-muted">{option.text}</p>
              <Button href={waysToStart.action.href} variant="secondary" className="mt-auto w-fit hover:!border-accent hover:!text-accent">
                {waysToStart.action.label}
              </Button>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
