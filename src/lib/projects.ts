export type Project = {
  slug: string;
  title: string;
  image?: string;
  imagePosition?: string;
  industry: string;
  services: string[];
  serviceSlugs: string[];
  summary: string;
  challenge: string;
  approach: string;
  solution: string;
  outcome: string;
  status: "concept";
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "ai-automation-software",
    image: "/work/ai-agents.jpeg",
    title: "AI Automation Software",
    industry: "Professional Services",
    services: ["Workflow Automation", "CRM Automation", "Custom Software"],
    serviceSlugs: ["ai-automation"],
    summary:
      "AI automation software that moves each new lead through your workflow: emails are sent, the CRM is updated, invoices are created, and meetings are booked.",
    challenge:
      "Teams lose hours repeating the same steps by hand. Follow-ups wait, records fall out of date, and invoices or meetings get missed.",
    approach:
      "We map the workflow from the first trigger to the finished task, then decide which steps run automatically and which need a person to approve them.",
    solution:
      "The concept connects email, CRM, invoicing, and calendar tools in one automated flow, with an activity log and approval steps so the team stays in control.",
    outcome:
      "This is an internal demonstration of how Xenon would structure AI automation software. It is not a live client engagement and does not include real performance metrics.",
    status: "concept",
    accent: "#F97023",
  },
  {
    slug: "ai-agents-chatbots",
    image: "/work/ai-agents-chatbots-v3.jpg",
    title: "AI Agents & Chatbots",
    industry: "Hospitality",
    services: ["AI Agents", "AI Chatbots", "Voice Agents"],
    serviceSlugs: ["ai-automation"],
    summary:
      "AI agents and chatbots that answer customers around the clock on your website, phone, and social channels, check availability, and take bookings.",
    challenge:
      "Customers ask questions at all hours and on many channels. When replies are slow, they leave before buying.",
    approach:
      "We define what the agent may answer and do, which data it reads, such as availability and calendars, and when it hands the conversation to a person.",
    solution:
      "The concept shows one agent serving website, phone, and social messages, with availability checks, bookings, and human handoff.",
    outcome:
      "This is an internal demonstration of how Xenon would structure AI agents and chatbots. It is not a live client engagement and does not include real performance metrics.",
    status: "concept",
    accent: "#F97023",
  },
  {
    slug: "ai-video-editing",
    image: "/work/ai-video-editing-v3.jpg",
    title: "AI Video Editing",
    industry: "Media & Marketing",
    services: ["AI Animation", "Motion Graphics", "Social Cuts"],
    serviceSlugs: ["video-editing"],
    summary:
      "AI-assisted video editing that turns raw footage into short, captioned clips: cuts, auto captions, and vertical versions ready for social.",
    challenge:
      "Editing by hand is slow. Good footage sits unused, and every platform needs its own length, format, and captions.",
    approach:
      "We define the message and the platforms first, then let AI handle rough cuts and captions while an editor reviews pacing, wording, and brand style.",
    solution:
      "The concept shows one workflow from raw footage to finished clips, with scene selection, auto captions, vertical and wide exports, and an approval step.",
    outcome:
      "This is an internal demonstration of how Xenon would structure AI video editing. It is not a live client engagement and does not include real performance metrics.",
    status: "concept",
    accent: "#F97023",
  },
  {
    slug: "custom-software-development",
    image: "/work/custom-software.jpg",
    title: "Custom Software Development",
    industry: "Ecommerce & Retail",
    services: ["Web Applications", "API Development", "Custom Software"],
    serviceSlugs: ["custom-software", "web-ecommerce"],
    summary:
      "Custom software built around how your business sells and delivers: online store, cart, order handling, and live delivery tracking in one system.",
    challenge:
      "Off-the-shelf tools rarely match the way a business works, so teams juggle separate apps for the store, orders, and delivery.",
    approach:
      "We map the journey from product page to doorstep, then build only the screens, data, and integrations that journey needs.",
    solution:
      "The concept includes a web storefront, a shopping cart, delivery time slots, an order dashboard, and a mobile view where customers follow their order.",
    outcome:
      "This is an internal demonstration of how Xenon would structure custom software development. It is not a live client engagement and does not include real performance metrics.",
    status: "concept",
    accent: "#F97023",
  },
  {
    slug: "seo-digital-marketing",
    image: "/work/seo-marketing.jpg",
    title: "SEO & Digital Marketing",
    industry: "Ecommerce & Retail",
    services: ["Local SEO", "Content Strategy", "Performance Marketing"],
    serviceSlugs: ["seo-marketing", "web-ecommerce"],
    summary:
      "SEO and digital marketing that help customers find you: local search, social media, paid ads, and email, tracked together in one clear report.",
    challenge:
      "Many businesses are hard to find in search and cannot tell which marketing channel is actually bringing visitors.",
    approach:
      "We start with what customers search for, fix the site and local listings, then plan content and ads around those searches.",
    solution:
      "The concept shows local SEO, social and search ads, email follow-up, and a report that breaks down visitors by source.",
    outcome:
      "This is an example of how Xenon would structure an SEO and marketing program. The business and figures shown are illustrative, not client results.",
    status: "concept",
    accent: "#F97023",
  },
  {
    slug: "keystone-listings",
    title: "Keystone Listing Platform",
    industry: "Real Estate",
    services: ["Machine Learning", "Web Applications", "API Development"],
    serviceSlugs: ["custom-software", "web-ecommerce"],
    summary:
      "A concept property platform that matches buyers to listings, organizes viewing requests, and keeps agents on one shared record.",
    challenge:
      "Listings, buyer preferences, and viewing requests often sit in separate tools. Agents repeat the same questions, and good matches are missed.",
    approach:
      "We mapped the path from first search to booked viewing, then defined the listing data and buyer signals a recommendation model would need.",
    solution:
      "The concept includes structured listing search, preference-based recommendations, a viewing request calendar, and an agent dashboard with activity history.",
    outcome:
      "Internal demonstration of product and data design for real estate. It is not a live client system and includes no real listings or results.",
    status: "concept",
    accent: "#F97023",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const industries = [
  "Healthcare",
  "Real Estate",
  "Ecommerce & Retail",
  "Professional Services",
  "Education",
  "Financial Services",
  "Automotive",
  "Startups & SaaS",
] as const;
