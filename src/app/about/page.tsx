import { CtaBanner } from "@/components/ui/CtaBanner";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMeta } from "@/lib/seo";
import { whyPoints } from "@/lib/content";

export const metadata = pageMeta({
  title: "About Us",
  description:
    "Xenon Digital Solutions is a technology and digital growth partner serving businesses across the United States and worldwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A partner for operators who need technology that holds up in production."
        description="Xenon Digital Solutions helps companies automate operations, commission custom software, and grow a credible digital presence. We serve businesses across the United States and work with clients worldwide."
      />
      <section className="section-pad bg-navy">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading title="What we believe" />
            <div className="mt-6 space-y-5 text-[1.05rem] leading-7 text-muted">
              <p>
                Serious companies do not need more noise. They need systems that staff will use, websites that explain
                the offer, and automation that is honest about what software can and cannot do.
              </p>
              <p>
                We work as a compact, senior-minded studio: discovery is thorough, recommendations are specific, and
                delivery is documented. When a packaged tool is the better choice, we say so. When custom work is
                justified, we design it to be owned.
              </p>
              <p>
                Xenon does not publish invented client logos, awards, or performance claims. Trust is built through
                process, writing, and the quality of the work itself.
              </p>
            </div>
          </div>
          <aside className="rounded-2xl border border-line bg-navy-800 p-8 lg:col-span-5">
            <h2 className="text-lg font-semibold text-white">At a glance</h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="font-medium text-white">Positioning</dt>
                <dd className="mt-1 text-muted">Full-service technology and digital growth partner.</dd>
              </div>
              <div>
                <dt className="font-medium text-white">Primary market</dt>
                <dd className="mt-1 text-muted">United States</dd>
              </div>
              <div>
                <dt className="font-medium text-white">Secondary market</dt>
                <dd className="mt-1 text-muted">Worldwide</dd>
              </div>
              <div>
                <dt className="font-medium text-white">Focus</dt>
                <dd className="mt-1 text-muted">AI automation, custom software, web & ecommerce, SEO & marketing.</dd>
              </div>
            </dl>
          </aside>
        </Container>
      </section>
      <section className="section-pad bg-paper">
        <Container>
          <SectionHeading title="How we show up" description="The operating principles behind every engagement." />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {whyPoints.map((item) => (
              <div key={item.title} className="rounded-xl border border-line bg-navy-700 p-6">
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
