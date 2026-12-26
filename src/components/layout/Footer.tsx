import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { companyNav, serviceNav, site } from "@/lib/site";
import { industryDetails } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();
  const hasSocial = Boolean(site.social.linkedin || site.social.instagram);

  return (
    <footer className="border-t border-white/10 bg-navy text-white">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo invert />
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/68">
              A technology and digital growth partner for businesses that need automation, custom software, and a
              stronger online presence.
            </p>
            <p className="mt-4 text-sm text-white/68">{site.tagline}</p>
            <address className="mt-5 text-sm not-italic leading-6 text-white/68">
              <span className="block font-semibold text-white">Company address</span>
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region} {site.address.postalCode}
            </address>
            {site.contactEmail ? (
              <p className="mt-5 text-sm">
                <a className="text-white underline-offset-4 hover:underline" href={`mailto:${site.contactEmail}`}>
                  {site.contactEmail}
                </a>
              </p>
            ) : (
              <p className="mt-5 text-sm text-white/68">
                Project inquiries are received through the{" "}
                <Link href="/contact" className="text-white underline-offset-4 hover:underline">
                  contact form
                </Link>
                .
              </p>
            )}
          </div>
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Services</p>
            <ul className="mt-4 space-y-2.5">
              {serviceNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-white/75 hover:text-white">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Industries</p>
            <ul className="mt-4 space-y-2.5">
              {industryDetails.slice(0, 6).map((item) => (
                <li key={item.slug}>
                  <Link href="/industries" className="text-sm text-white/75 hover:text-white">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Company</p>
            <ul className="mt-4 space-y-2.5">
              {companyNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-white/75 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            {hasSocial ? (
              <div className="mt-6 flex gap-4 text-sm">
                {site.social.linkedin ? (
                  <a href={site.social.linkedin} className="text-white/75 hover:text-white">
                    LinkedIn
                  </a>
                ) : null}
                {site.social.instagram ? (
                  <a href={site.social.instagram} className="text-white/75 hover:text-white">
                    Instagram
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Serving businesses across the United States and worldwide.</p>
        </div>
      </Container>
    </footer>
  );
}
