import Link from "next/link";
import { Briefcase, Building2, GraduationCap, HeartPulse, Landmark, ShoppingBag } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { industries } from "@/content/home";

// In the same order as the industries in the content file.
const icons = [HeartPulse, Building2, ShoppingBag, Briefcase, GraduationCap, Landmark];

export function IndustriesSection() {
  return (
    <section className="section-pad border-t border-accent/25 bg-navy">
      <Container>
        <SectionHeading eyebrow={industries.label} title={industries.title} description={industries.text} align="center" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {industries.items.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <li key={item.name}>
                <Link
                  href="/industries"
                  className="group flex h-full items-start gap-4 rounded-xl border border-line bg-navy-800 p-5 transition-colors duration-300 hover:border-accent/60 sm:p-6"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-black">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-accent">{item.name}</h3>
                    <span className="mt-1 block text-sm leading-6 text-muted">{item.text}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
