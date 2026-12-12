import { Container } from "@/components/ui/Container";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <section className="border-b border-line bg-navy text-white">
      <Container className="py-14 sm:py-16 lg:py-20">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan">{eyebrow}</p>
        ) : null}
        <h1 className="display mt-4 max-w-3xl text-4xl sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-white/72 sm:text-lg">{description}</p>
      </Container>
    </section>
  );
}
