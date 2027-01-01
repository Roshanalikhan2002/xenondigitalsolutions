export const site = {
  name: "Xenon Digital Solutions",
  shortName: "Xenon",
  homeTitle: "AI Automation, Agents, SEO, Marketing & AI Video Editing",
  tagline: "AI Software That Does the Busywork.",
  altTagline: "Intelligent Technology. Measurable Growth.",
  description:
    "Xenon Digital Solutions builds AI automation software, AI agents and chatbots, and custom software, with SEO, digital marketing, AI video editing, and motion graphics.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://xenondigitalsolutions.com",
  locale: "en_US",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@xenondigitalsolutions.com",
  address: {
    street: "707 North East St",
    city: "Bloomington",
    region: "IL",
    postalCode: "61701",
    country: "US",
  },
  bookingUrl: process.env.BOOKING_URL ?? "",
  whatsapp: { number: "+1 (786) 527-2223", url: "https://wa.me/17865272223" },
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/company/xenon-digital-solutions",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/xenondigitalsolutions/",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/xenondigitalsolutionsofficial/",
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
    title: "AI Automation Software",
    description: "Leads, emails, CRM, invoices, and bookings that move on their own.",
  },
  {
    href: "/services/ai-agents-chatbots",
    title: "AI Agents & Chatbots",
    description: "Answers and bookings on your website, phone, and social channels.",
  },
  {
    href: "/services/custom-software",
    title: "Custom Software",
    description: "Web apps, online stores, CRMs, dashboards, and SaaS.",
  },
  {
    href: "/services/seo-marketing",
    title: "SEO & Digital Marketing",
    description: "Local search, content, social, and paid ads, measured together.",
  },
  {
    href: "/services/video-editing",
    title: "AI Video Editing",
    description: "Raw footage turned into captioned, ready-to-post videos.",
  },
  {
    href: "/services/motion-graphics",
    title: "Motion Graphics",
    description: "Animated titles, explainers, and brand films.",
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
  "AI Automation Software",
  "AI Agents & Chatbots",
  "Custom Software Development",
  "SEO & Digital Marketing",
  "AI Video Editing",
  "Motion Graphics",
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
