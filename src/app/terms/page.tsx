import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Terms & Conditions",
  description: `Website terms for ${site.name}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="These terms govern use of this website. Project work is governed by a separate statement of work or services agreement."
      />
      <Container className="section-pad max-w-3xl space-y-8 text-[1.05rem] leading-7 text-muted">
        <section>
          <h2 className="text-xl font-semibold text-white">Use of the site</h2>
          <p className="mt-3">
            Content on this website is provided for general information. It is not a proposal, guarantee of outcomes, or
            offer of legal, medical, or financial advice. Case studies labeled as concept projects are demonstrations
            and are not client results.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">No guaranteed results</h2>
          <p className="mt-3">
            Search rankings, revenue, cost savings, and automation accuracy depend on factors outside our control. We
            do not guarantee specific commercial results.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">Intellectual property</h2>
          <p className="mt-3">
            The Xenon Digital Solutions name, mark, and original site content are owned by the operator of this site.
            You may not copy the site design or content for competing commercial use without permission.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">Limitation of liability</h2>
          <p className="mt-3">
            To the extent permitted by law, we are not liable for damages arising from use of this informational
            website. Engagement liability is defined in project contracts.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">Governing considerations</h2>
          <p className="mt-3">
            These website terms should be finalized with legal counsel, including governing law, once the operating
            entity and jurisdiction are confirmed.
          </p>
        </section>
      </Container>
    </>
  );
}
