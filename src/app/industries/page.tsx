import { Briefcase, Building2, Car, GraduationCap, HeartPulse, Landmark, Rocket, ShoppingBag } from "lucide-react";
import { ClosingSection } from "@/components/home/ClosingSection";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { industryDetails } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Industries",
  description:
    "Digital solutions for healthcare, real estate, ecommerce, professional services, education, finance, automotive, and startups.",
  path: "/industries",
});

// In the same order as industryDetails.
const icons = [HeartPulse, Building2, ShoppingBag, Briefcase, GraduationCap, Landmark, Car, Rocket];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Built around how"
        highlight="your sector works."
        description="Every sector loses time in different places. We begin with yours."
        image="/images/home/solution-erp.webp"
        imageAlt="Orders and inventory screen"
      />
      <section className="section-pad bg-paper">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industryDetails.map((industry, index) => {
              const Icon = icons[index % icons.length];
              return (
                <li
                  key={industry.slug}
                  id={industry.slug}
                  className="group scroll-mt-[var(--header-h)] rounded-3xl border border-line bg-navy-800 p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-[radial-gradient(ellipse_at_top_left,rgba(249,112,35,0.22),transparent_70%)]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-black transition-transform duration-300 group-hover:-rotate-12">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h2 className="mt-5 text-lg font-semibold text-white">{industry.name}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted">{industry.summary}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-center text-sm text-muted">
            We do not imply regulatory certifications unless they are part of a defined engagement.
          </p>
        </Container>
      </section>
      <ClosingSection compact />
    </>
  );
}
