export const site = {
  name: "Xenon Digital Solutions",
  shortName: "Xenon",
  tagline: "Technology That Moves Your Business Forward.",
  altTagline: "Intelligent Technology. Measurable Growth.",
  description:
    "Xenon Digital Solutions is a technology and digital growth partner helping businesses build software, grow through SEO and digital marketing, and present their brand with graphic design and AI animation video editing.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://xenondigitalsolutions.com",
  locale: "en_US",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  address: {
    street: "707 North East St",
    city: "Bloomington",
    region: "IL",
    postalCode: "61701",
    country: "US",
  },
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "",
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services", mega: true },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const serviceNav = [
  {
    href: "/services/ai-automation",
    title: "AI & Automation",
    description: "Agents, chatbots, RAG systems, and operational workflows.",
  },
  {
    href: "/services/custom-software",
    title: "Custom Software",
    description: "CRM, ERP, SaaS, machine learning, RAG chatbots, and full software-house delivery.",
  },
  {
    href: "/services/web-ecommerce",
    title: "Web & Ecommerce",
    description: "Business websites, Shopify, and conversion-focused stores.",
  },
  {
    href: "/services/seo-marketing",
    title: "SEO & Digital Marketing",
    description: "Technical SEO, content, performance marketing, Meta Ads, and local visibility.",
  },
  {
    href: "/services/graphic-design",
    title: "Graphic Design",
    description: "Brand identity, layouts, and visual systems for digital and print.",
  },
  {
    href: "/services/video-editing",
    title: "AI Animation Video Editing",
    description: "AI animation, motion graphics, and edited video with a clear story.",
  },
] as const;

export const companyNav = [
  { href: "/about", label: "About Us" },
  { href: "/process", label: "Our Process" },
  { href: "/work", label: "Our Work" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
] as const;

export const serviceInterests = [
  "AI & Automation",
  "Custom Software Development",
  "Web & Ecommerce Development",
  "SEO & Digital Marketing",
  "Graphic Design",
  "AI Animation Video Editing",
  "Multiple services / not sure yet",
] as const;

export const budgetRanges = [
  "Under $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000 – $100,000",
  "$100,000+",
  "Not sure yet",
] as const;
