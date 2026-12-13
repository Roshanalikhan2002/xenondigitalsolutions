import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CtaBanner({
  title = "Let's Build Something That Moves Your Business Forward.",
  description = "Whether you're looking to automate operations, develop custom software, or grow your digital presence, let's discuss what's possible.",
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
