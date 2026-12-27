import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CtaBanner({
  title = "Which task should stop taking your team's time?",
  description = "Tell us about one workflow, product, or campaign. We will suggest a practical first step.",
  cta = "Start Your Project",
  href = "/contact",
}: {
  title?: string;
  description?: string;
  cta?: string;
  href?: string;
}) {
  return (
    <section className="bg-navy">
      <Container className="section-pad">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="display text-3xl text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/70">{description}</p>
          <div className="mt-8 flex justify-center">
            <Button href={href} variant="primary" size="lg">
              {cta}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
