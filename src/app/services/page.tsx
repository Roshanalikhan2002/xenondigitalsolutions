import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { pageMeta } from "@/lib/seo";
import { serviceNav } from "@/lib/site";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Explore Xenon Digital Solutions services: AI automation, custom software, web and ecommerce development, and SEO and digital marketing.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Four practices. One accountable partner."
        description="We help companies automate operations, build software, launch digital properties, and earn visibility. Each practice can stand alone or run as a coordinated program."
      />
      <section className="section-pad bg-white">
        <Container className="grid gap-6 md:grid-cols-2">
          {serviceNav.map((service) => (
            <Link key={service.href} href={service.href} className="group rounded-2xl border border-line bg-paper/70 p-8">
              <h2 className="text-2xl font-semibold tracking-tight text-navy group-hover:text-accent">{service.title}</h2>
              <p className="mt-3 text-[1.05rem] leading-7 text-muted">{service.description}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent">
                View service <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
