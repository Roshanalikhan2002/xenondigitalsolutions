import type { ServiceContent } from "@/components/services/ServiceLayout";

export const aiService: ServiceContent = {
  eyebrow: "AI & Automation",
  title: "Automation that fits the way your teams already work.",
  description:
    "We design AI agents, chatbots, voice workflows, and RAG systems that reduce repetitive work—with review, logging, and handover to people when judgment is required.",
  problemTitle: "The business problem",
  problem:
    "Most companies do not need a chatbot for its own sake. They need fewer dropped leads, faster first responses, cleaner CRM data, and less time spent copying information between tools.",
  solutionTitle: "Our solution",
  solution:
    "Xenon maps the workflow first, then introduces automation where it is reliable. Knowledge is retrieved from approved sources. Actions are constrained. Humans stay in the loop for exceptions.",
  capabilities: [
    { title: "AI agents", body: "Task-oriented agents that gather context, take defined actions, and report status back to a system of record." },
    { title: "Customer support chatbots", body: "Guided conversations grounded in your help content, with escalation to a person when confidence is low." },
    { title: "Voice calling agents", body: "Outbound or inbound call flows for qualification, reminders, and routing—designed around scripts you approve." },
    { title: "RAG knowledge assistants", body: "Retrieval-augmented answers from internal documents, policies, and product information." },
    { title: "Lead generation automation", body: "Capture, enrichment, and follow-up sequences that keep inquiries from stalling." },
    { title: "CRM automation", body: "Assignment, reminders, and field updates that keep pipeline data current." },
    { title: "Business workflow automation", body: "Approvals, notifications, and status tracking across operations." },
    { title: "Document processing", body: "Extraction and classification of recurring documents with human verification." },
  ],
  useCases: [
    "Support teams answering the same product questions every day",
    "Sales teams losing inbound leads after hours",
    "Operations teams re-keying data between forms and spreadsheets",
    "Knowledge trapped in PDFs and shared drives",
  ],
  stack: ["Python", "Node.js", "OpenAI-compatible APIs", "Vector search", "Webhooks", "Zapier / Make", "Custom CRM APIs", "Twilio-compatible voice"],
  faqs: [
    { question: "Will this replace our staff?", answer: "The goal is to remove repetitive work, not to promise headcount reduction. People remain responsible for exceptions, quality, and customer relationships." },
    { question: "Do you guarantee accuracy?", answer: "No. Language models can be wrong. We design retrieval, constraints, and review so errors are visible and contained." },
    { question: "Can this connect to our existing tools?", answer: "Yes, when those tools expose APIs, webhooks, or exportable data. Integrations are scoped during discovery." },
  ],
  relatedSlug: "ai-automation",
};

export const softwareService: ServiceContent = {
  eyebrow: "Custom Software",
  title: "Software designed around your operations—not a generic template.",
  description:
    "We build CRMs, ERPs, SaaS products, machine learning systems, RAG chatbots, dashboards, and APIs—as a complete software house, from discovery through launch.",
  problemTitle: "The business problem",
  problem:
    "Spreadsheets, disconnected SaaS tools, and one-size-fits-all CRMs create duplicate data and workarounds. The cost is not only license fees—it is lost time and unclear ownership.",
  solutionTitle: "Our solution",
  solution:
    "Xenon designs a data model and interface around the work your teams already do. We integrate what is worth keeping and replace what is slowing you down.",
  capabilities: [
    { title: "CRM and ERP", body: "Customer, inventory, and operations systems tailored to your pipeline and processes." },
    { title: "SaaS products", body: "Multi-tenant applications with billing, roles, and product analytics foundations." },
    { title: "Business dashboards", body: "Operational views for the metrics leadership actually uses." },
    { title: "Custom web applications", body: "Internal and customer-facing applications with clear permissions." },
    { title: "Backend and API development", body: "Stable interfaces for web, mobile, and partner systems." },
    { title: "Database systems", body: "Schema design, migrations, and data integrity for growing datasets." },
    { title: "Third-party integrations", body: "Connections to payments, email, storage, and industry tools." },
    { title: "Machine learning", body: "Models for prediction, classification, and recommendations, trained and checked against your data." },
    { title: "RAG chatbots", body: "Retrieval-augmented chatbots that answer from approved documents and hand off when the answer is uncertain." },
    { title: "Software house delivery", body: "End-to-end product work: discovery, design, engineering, testing, launch, and handover as one engagement." },
  ],
  useCases: [
    "A sales process that no packaged CRM represents accurately",
    "An internal tool staff currently run in spreadsheets",
    "A product idea that needs a maintainable MVP, not a prototype dump",
    "Multiple systems that need a single source of truth",
    "A product that needs machine learning or a document-grounded chatbot inside the software",
  ],
  stack: ["TypeScript", "React", "Next.js", "Node.js", "Python", "Machine learning", "Vector search", "PostgreSQL", "REST / GraphQL", "Cloud hosting"],
  faqs: [
    { question: "Build vs. buy?", answer: "If a proven product covers 90% of the need, we say so. Custom software is for workflows that create advantage or reduce operational drag." },
    { question: "Who owns the code?", answer: "Client ownership is defined in the statement of work. We build for handover, not lock-in." },
    { question: "How do you handle security?", answer: "Access control, secrets management, and testing are part of delivery. Specific compliance programs are scoped only when required." },
  ],
  relatedSlug: "custom-software",
};

export const webService: ServiceContent = {
  eyebrow: "Web & Ecommerce",
  title: "Websites and stores that explain the offer and make the next step obvious.",
  description:
    "We design and develop business websites, Shopify stores, and custom web applications with conversion-focused structure and careful responsive engineering.",
  problemTitle: "The business problem",
  problem:
    "Many sites look current and still fail: unclear services, slow pages, weak mobile layouts, and checkout or inquiry paths that ask too much too soon.",
  solutionTitle: "Our solution",
  solution:
    "Xenon starts with information architecture and user journeys, then designs and builds a site that is readable, fast, and easy to update. Visual polish follows structure—not the other way around.",
  capabilities: [
    { title: "Business websites", body: "Service, industry, and company pages with a coherent content system." },
    { title: "Shopify development", body: "Theme work, merchandising templates, and storefront UX for growing catalogs." },
    { title: "Ecommerce platforms", body: "Custom or platform-based stores with product, cart, and checkout care." },
    { title: "Conversion-focused design", body: "Hierarchy, forms, and calls to action that respect the buying process." },
    { title: "Responsive development", body: "Layouts designed for phones first, then refined for large screens." },
    { title: "Website redesign", body: "Rebuilds that protect useful content and improve structure, speed, and clarity." },
  ],
  useCases: [
    "A brochure site that does not explain services or capture inquiries",
    "A Shopify catalog that is hard to browse on mobile",
    "A redesign needed after years of plugin clutter",
    "A marketing site that must sit in front of a custom application",
  ],
  stack: ["Next.js", "React", "Shopify", "Headless CMS", "Tailwind CSS", "Accessible HTML"],
  faqs: [
    { question: "Do you only build in Next.js?", answer: "No. Next.js is our default for marketing and application work, but Shopify or another platform may be the better fit." },
    { question: "Will a new site hurt our search visibility?", answer: "Redirects, URL planning, and content mapping are part of redesign work. Rankings are never guaranteed." },
    { question: "Can we update the site ourselves?", answer: "Yes. We plan an editing model that matches how your team actually publishes." },
  ],
  relatedSlug: "web-ecommerce",
};

export const marketingService: ServiceContent = {
  eyebrow: "SEO & Digital Marketing",
  title: "Search and campaigns that support a real sales process.",
  description:
    "Technical SEO, local presence, content strategy, Google Ads, performance marketing, Meta Ads, and social programs planned around how customers look for firms like yours.",
  problemTitle: "The business problem",
  problem:
    "Traffic without qualified inquiries is expensive. Rankings without a site that converts are wasted. Paid media without tracking is guesswork.",
  solutionTitle: "Our solution",
  solution:
    "Xenon treats the website, content, and campaigns as one system. We fix crawl and structure issues, plan pages around demand, and only scale paid spend when measurement is in place. We do not promise rankings or revenue.",
  capabilities: [
    { title: "Technical SEO", body: "Indexation, performance, structured data, and site architecture." },
    { title: "Local SEO", body: "Location pages and profile hygiene for multi-location businesses." },
    { title: "On-page SEO", body: "Titles, headings, internal links, and content that answers search intent." },
    { title: "Keyword research", body: "Demand mapping that informs the sitemap—not a spreadsheet that sits unused." },
    { title: "Content strategy", body: "Service and resource pages written for buyers and maintainable by your team." },
    { title: "Google Ads", body: "Search and performance campaigns with clear conversion actions." },
    { title: "Performance marketing", body: "Paid programs measured on leads and sales, with tracking in place before spend scales." },
    { title: "Meta Ads", body: "Facebook and Instagram campaigns for demand, retargeting, and offers that can be measured." },
    { title: "Social media marketing", body: "Channel plans that support brand and pipeline, not empty posting calendars." },
  ],
  useCases: [
    "A strong offer that is invisible in search",
    "Local competitors outranking a better operator",
    "Paid spend without trustworthy conversion tracking",
    "A new site that needs an indexation and content plan",
  ],
  stack: ["Search Console", "Analytics", "Google Ads", "Meta Ads", "On-page systems", "Schema.org", "Content CMS"],
  faqs: [
    { question: "Can you guarantee first-page rankings?", answer: "No. Search results are competitive and change. We work on the factors we can control: site quality, content, and technical health." },
    { question: "How soon will we see results?", answer: "Technical fixes can surface quickly. Content and authority take longer. Timelines are discussed after an audit—not as a slogan." },
    { question: "Do you require a long retainer?", answer: "Engagement length depends on the work. Some projects are audits and implementation; others are ongoing programs." },
  ],
  relatedSlug: "seo-marketing",
};

export const graphicService: ServiceContent = {
  eyebrow: "Graphic Design",
  title: "Visual systems that make the business look as considered as the work behind it.",
  description:
    "We design brand identity, marketing layouts, and digital visual language so software, websites, and campaigns share one coherent face.",
  problemTitle: "The business problem",
  problem:
    "Many companies grow with mismatched files: a logo that does not scale, ads that look unrelated to the website, and presentations that dilute trust.",
  solutionTitle: "Our solution",
  solution:
    "Xenon builds a practical visual system—type, color, layout, and usage rules—then applies it to the surfaces customers actually see. Design supports the offer; it does not decorate around it.",
  capabilities: [
    { title: "Brand identity", body: "Marks, color, type, and a simple guide teams can actually follow." },
    { title: "Logo systems", body: "Primary and alternate marks for web, social, and signage without visual noise." },
    { title: "Marketing collateral", body: "One-pagers, decks, and campaign assets aligned to the same grid." },
    { title: "Social creative", body: "Repeatable templates for channels you intend to maintain." },
    { title: "Presentation design", body: "Sales and investor decks with hierarchy, not clip-art density." },
    { title: "UI visual language", body: "Interface styling that matches the brand without fighting usability." },
  ],
  useCases: [
    "A company that has outgrown a DIY logo",
    "Campaigns that do not look like the website",
    "A product UI that needs a calmer, more premium surface",
    "Launch materials needed alongside a new site or film",
  ],
  stack: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Brand guidelines", "Component libraries"],
  faqs: [
    { question: "Do you only design logos?", answer: "No. A mark is one part of a system. We start with how the brand will be used on the website, product, and campaigns." },
    { question: "Can you work from an existing brand?", answer: "Yes. We can refine what you have or rebuild when the current system cannot scale." },
    { question: "Do you print production files?", answer: "We deliver print-ready files when print is in scope. Production and shipping are specified per project." },
  ],
  relatedSlug: "graphic-design",
};

export const videoService: ServiceContent = {
  eyebrow: "AI Animation Video Editing",
  title: "AI animation and edited video that explain the offer and stay on-brand.",
  description:
    "We produce AI animation, motion graphics, and edited video for software launches, SEO content, and paid campaigns—without empty effects.",
  problemTitle: "The business problem",
  problem:
    "Uncut footage and generic motion rarely help a buyer understand the offer. The result is content that looks busy and still says very little.",
  solutionTitle: "Our solution",
  solution:
    "Xenon treats AI animation and video editing as structured communication: story, pacing, type, and sound. Motion is planned against the channel and the next action you want the viewer to take.",
  capabilities: [
    { title: "AI animation", body: "Generated and directed animation for explainers, ads, and product stories." },
    { title: "Motion graphics", body: "Titles, diagrams, and on-brand motion that support the message." },
    { title: "Product videos", body: "Explainers that show how software or a service actually works." },
    { title: "Social cuts", body: "Vertical and square versions planned from the same master, not leftover crops." },
    { title: "Brand films", body: "Short company stories for the website, events, and paid media." },
    { title: "Launch content", body: "Coordinated animation and video for a product, site, or campaign launch." },
  ],
  useCases: [
    "A software launch that needs a clear animated explainer",
    "A brand site that should carry motion, not a still hero only",
    "Paid campaigns that need watchable creative, not slide decks",
    "A library of raw footage that still needs structure and animation",
  ],
  stack: ["AI animation tools", "Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Captioning"],
  faqs: [
    { question: "Do you shoot as well as edit?", answer: "AI animation and editing are the core offer. Production or direction can be scoped when the project needs it." },
    { question: "Can you work from our existing footage?", answer: "Yes. Discovery includes a review of what is usable, what can be animated, and what still needs to be captured." },
    { question: "Will you add heavy effects?", answer: "Only when they serve the story. We prefer clarity, pacing, and type over decoration." },
  ],
  relatedSlug: "video-editing",
};
