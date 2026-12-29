import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { FooterWordmark } from "@/components/layout/FooterWordmark";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { companyNav, serviceNav, site } from "@/lib/site";
import { industryDetails } from "@/lib/content";

const socialLinks = [
  { href: site.whatsapp.url, label: "WhatsApp", icon: WhatsAppIcon },
  { href: site.social.facebook, label: "Facebook", icon: Facebook },
  { href: site.social.instagram, label: "Instagram", icon: Instagram },
  { href: site.social.linkedin || "https://www.linkedin.com/", label: "LinkedIn", icon: Linkedin },
].filter((link) => link.href);

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-navy text-white">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo invert />
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/68">
              AI automation, chatbots, and custom software, with the SEO, marketing, video, and motion that help customers find you.
            </p>
            <p className="mt-4 text-sm text-white/68">{site.tagline}</p>
            <address className="mt-5 text-sm not-italic leading-6 text-white/68">
              <span className="block font-semibold text-white">Company address</span>
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region} {site.address.postalCode}
            </address>
            <p className="mt-5 text-sm">
              <a
                className="text-white underline-offset-4 hover:underline"
                href={site.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp: {site.whatsapp.number}
              </a>
            </p>
            {site.contactEmail ? (
              <p className="mt-2 text-sm">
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
            <ul className="mt-6 flex gap-3">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Xenon Digital Solutions on ${label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-black transition-colors [@media(hover:hover)]:hover:bg-white"
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Serving businesses across the United States and worldwide.</p>
        </div>
      </Container>
      {/* The space below keeps the floating chat button off the letters. */}
      <div className="px-2 pb-24 sm:px-4">
        <FooterWordmark />
      </div>
    </footer>
  );
}
