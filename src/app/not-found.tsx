import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="section-pad text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">404</p>
      <h1 className="display mt-3 text-4xl">This page is not available.</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">
        The link may be outdated, or the page may have moved. Return home or start a project inquiry.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button href="/">Back home</Button>
        <Button href="/contact" variant="secondary">
          Contact
        </Button>
      </div>
    </Container>
  );
}
