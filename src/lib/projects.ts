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
    image: "/work/ai-agents-chatbots-v2.jpeg",
    imagePosition: "75% 20%",
    title: "AI Agents & Chatbots",
    industry: "Ecommerce & Retail",
    services: ["AI Agents", "AI Chatbots", "Voice Agents"],
    serviceSlugs: ["ai-automation"],
    summary:
      "AI agents and chatbots that answer customers around the clock on your website, phone, and social channels, check order status, and take bookings.",
    challenge:
      "Customers ask questions at all hours and on many channels. When replies are slow, they leave before buying.",
    approach:
      "We define what the agent may answer and do, which data it reads, such as orders and calendars, and when it hands the conversation to a person.",
    solution:
      "The concept shows one agent serving website, phone, and social messages, with order status lookup, bookings, and human handoff.",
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
    slug: "rivulet-ops",
    title: "Rivulet Operations Hub",
    industry: "Startups & SaaS",
    services: ["Workflow Automation", "Custom Software", "Integrations"],
    serviceSlugs: ["ai-automation", "custom-software"],
    summary:
      "A concept operations hub that connects intake forms, approvals, and status updates across tools teams already use.",
    challenge:
      "Growing teams copy data between forms, chat, and spreadsheets. Work is completed, but the process is opaque and easy to drop.",
    approach:
      "We documented the real handoffs—who starts work, who approves it, and what “done” looks like—then designed automation around those rules.",
    solution:
      "The concept shows a request inbox, approval states, SLA timers, and integration points for CRM, email, and document storage.",
    outcome:
      "A labeled concept project illustrating Xenon’s workflow design method. Not a production client system.",
    status: "concept",
    accent: "#F97023",
  },
  {
    slug: "harbor-presence",
    title: "Harbor Practice Site",
    industry: "Healthcare",
    services: ["Business Websites", "Technical SEO", "Local SEO"],
    serviceSlugs: ["web-ecommerce", "seo-marketing"],
    summary:
      "A concept website for a multi-location professional practice, built around service pages, location pages, and clear next steps.",
    challenge:
      "Service businesses often have a brochure homepage that does not explain offerings, locations, or how to inquire.",
    approach:
      "We structured the site around search intent and patient or client questions, then designed a calm visual system that supports trust without medical claims.",
    solution:
      "The concept includes service clusters, location templates, FAQ modules, and a consultation form with accessible, readable layouts.",
    outcome:
      "Demonstration of Xenon’s content architecture and local SEO page design. Not affiliated with a real healthcare provider.",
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
