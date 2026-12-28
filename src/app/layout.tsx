import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Bot } from "lucide-react";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `AI Automation & Custom Software | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: site.description,
    url: site.url,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: ["United States", "Worldwide"],
    slogan: site.tagline,
    email: site.contactEmail,
    telephone: "+17865272223",
    sameAs: [site.social.facebook, site.social.instagram, site.social.linkedin].filter(Boolean),
    knowsAbout: [
      "AI automation software",
      "AI agents and chatbots",
      "Custom software development",
      "SEO",
      "Digital marketing",
      "AI video editing",
      "Motion graphics",
    ],
  };

  return (
    <html lang="en" className={jakarta.variable}>
      <body className="min-h-screen font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <a
          href={site.whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${site.name} on WhatsApp at ${site.whatsapp.number}`}
          className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-black shadow-nav sm:bottom-6 sm:right-6"
        >
          <Bot className="h-7 w-7" aria-hidden />
        </a>
      </body>
      <GoogleAnalytics gaId="G-LSVD0YKC90" />
    </html>
  );
}
