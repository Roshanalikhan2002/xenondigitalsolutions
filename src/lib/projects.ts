export type Project = {
  slug: string;
  title: string;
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
    slug: "lumen-support",
    title: "Lumen Support Desk",
    industry: "Professional Services",
    services: ["AI Agents", "Chatbots", "RAG Applications"],
    serviceSlugs: ["ai-automation"],
    summary:
      "A concept platform for routing customer questions through retrieval-augmented answers, human handoff, and structured follow-up.",
    challenge:
      "Support teams often split knowledge across help centers, inboxes, and tribal documentation. Customers wait, and answers vary by who is online.",
    approach:
      "We mapped the support journey from first question to resolution, then designed an architecture that retrieves approved knowledge before generating a reply, with clear escalation rules.",
    solution:
      "The concept includes a knowledge index, an agent workspace, conversation routing, and a review queue so teams can approve answers before they become default responses.",
    outcome:
      "This is an internal demonstration of how Xenon would structure an AI support program. It is not a live client engagement and does not include real performance metrics.",
    status: "concept",
    accent: "#1F6FEB",
  },
  {
    slug: "northline-crm",
    title: "Northline Lead System",
    industry: "Financial Services",
    services: ["CRM Automation", "Custom Software", "API Development"],
    serviceSlugs: ["custom-software", "ai-automation"],
    summary:
      "A concept CRM that captures inbound inquiries, scores follow-up, and keeps pipeline activity visible to sales and operations.",
    challenge:
      "Leads stall when they live in spreadsheets, disconnected forms, and personal inboxes. Managers cannot see what needs attention.",
    approach:
      "We defined intake sources, ownership rules, and a simple pipeline that a mid-size team can actually maintain—without forcing an oversized enterprise suite.",
    solution:
      "The concept combines a custom CRM data model, automated assignment, reminder workflows, and a dashboard for open work, stalled deals, and response time.",
    outcome:
      "Demonstration concept only. It shows Xenon’s approach to practical CRM design rather than a named client deployment.",
    status: "concept",
    accent: "#1AA7C2",
  },
  {
    slug: "atlas-commerce",
    title: "Atlas Commerce Studio",
    industry: "Ecommerce & Retail",
    services: ["Shopify Development", "UI/UX Design", "Website Optimization"],
    serviceSlugs: ["web-ecommerce", "seo-marketing"],
    summary:
      "A concept storefront focused on clear merchandising, fast product discovery, and a checkout path that reduces friction.",
    challenge:
      "Many catalogs bury products behind weak navigation, slow pages, and inconsistent product information.",
    approach:
      "We treated merchandising, search, and checkout as one system: category structure, product templates, and mobile-first layout before visual polish.",
    solution:
      "The concept includes structured collections, refined product pages, editorial storytelling blocks, and a streamlined cart experience designed for Shopify or a custom storefront.",
    outcome:
      "Internal demo of storefront UX and information architecture. No live sales data is associated with this concept.",
    status: "concept",
    accent: "#C45A1A",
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
    accent: "#3D6B4F",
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
    accent: "#4F5D8A",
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
