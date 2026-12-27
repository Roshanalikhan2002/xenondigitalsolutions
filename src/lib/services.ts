import type { ServiceContent } from "@/components/services/ServiceLayout";

export const aiService: ServiceContent = {
  eyebrow: "AI Automation Software",
  title: "Take the repetitive work off your team.",
  description:
    "Software that moves each lead, order, or request to the next step: emails sent, CRM updated, invoices created, and meetings booked.",
  problemTitle: "The business problem",
  problem:
    "Teams copy the same details between forms, inboxes, and spreadsheets. Follow-ups wait, records fall out of date, and invoices or meetings get missed.",
  solutionTitle: "Our solution",
  solution:
    "We start with one workflow that happens often, map it from trigger to finish, and automate the steps that are safe to automate. People approve the rest.",
  capabilities: [
    { title: "Workflow automation", body: "Approvals, reminders, and status updates that run without anyone chasing them." },
    { title: "Lead follow-up", body: "Every inquiry is captured, assigned, and answered, including after hours." },
    { title: "CRM automation", body: "Records and pipeline stages update as the work happens." },
    { title: "Invoices and bookings", body: "Invoices drafted and meetings scheduled from the same event." },
    { title: "Document processing", body: "Details extracted from recurring documents, checked by a person." },
    { title: "Tool integrations", body: "Email, calendar, accounting, and CRM connected through their APIs." },
  ],
  useCases: [
    "New leads that sit in an inbox until someone notices",
    "Staff re-typing form entries into a CRM or spreadsheet",
    "Invoices and follow-ups that depend on someone remembering",
    "Managers who cannot see which requests are stuck",
  ],
  stack: ["Python", "Node.js", "OpenAI-compatible APIs", "Webhooks", "Zapier / Make", "CRM APIs"],
  faqs: [
    { question: "Where should we start?", answer: "With one workflow that is frequent, repetitive, and easy to check. Once it works reliably, we extend to the next." },
    { question: "Will this replace our staff?", answer: "The goal is to remove repetitive work. People stay responsible for exceptions, quality, and customer relationships." },
    { question: "Who runs it after launch?", answer: "We agree this up front. You get documentation and an activity log, and ongoing support can be included." },
  ],
  relatedSlug: "ai-automation",
};

export const agentService: ServiceContent = {
  eyebrow: "AI Agents & Chatbots",
  title: "Answer customers day and night.",
  description:
    "AI agents and chatbots for your website, phone, and social channels that answer questions, check availability, take bookings, and hand over to your team.",
  problemTitle: "The business problem",
  problem:
    "Customers ask at all hours and on many channels. When the reply is slow, they leave, and staff spend the day answering the same questions.",
  solutionTitle: "Our solution",
  solution:
    "We decide with you what the agent may answer and do, ground it in your approved information, and give it a clear route to a person when it is unsure.",
  capabilities: [
    { title: "Website chat", body: "Answers drawn from your own services, prices, and policies." },
    { title: "Voice agents", body: "Call handling for questions, reminders, and routing, using scripts you approve." },
    { title: "Social and messaging", body: "One agent answering across the channels your customers already use." },
    { title: "Bookings and orders", body: "Checks availability, takes the booking, and sends the confirmation." },
    { title: "RAG knowledge assistants", body: "Retrieval-augmented answers from your documents for customers or staff." },
    { title: "Human handover", body: "A person can take over a conversation with its history in view." },
  ],
  useCases: [
    "A hotel, clinic, or shop answering the same questions every day",
    "Inquiries that arrive after closing time",
    "Missed calls that turn into lost bookings",
    "Support knowledge scattered across documents and inboxes",
  ],
  stack: ["OpenAI-compatible APIs", "Vector search", "Node.js", "Python", "Twilio-compatible voice", "Messaging APIs"],
  faqs: [
    { question: "Do you guarantee every answer is correct?", answer: "No. Language models can be wrong. We limit what the agent answers from, log conversations, and hand off when confidence is low." },
    { question: "Can it use our existing booking or order system?", answer: "Yes, when that system offers an API or webhooks. We confirm this during discovery." },
    { question: "Can our team step in?", answer: "Yes. Handover to a person is part of the design." },
  ],
  relatedSlug: "ai-agents-chatbots",
};

export const softwareService: ServiceContent = {
  eyebrow: "Custom Software Development",
  title: "Software built around how your business works.",
  description:
    "Web applications, online stores, CRMs, dashboards, SaaS products, and APIs, taken from first sketch to launch.",
  problemTitle: "The business problem",
  problem:
    "Off-the-shelf tools rarely match the way a business sells and delivers, so teams juggle separate apps and fill the gaps with spreadsheets.",
  solutionTitle: "Our solution",
  solution:
    "We map the journey from customer to back office, then build only the screens, data, and integrations it needs. If an existing product does the job, we say so.",
  capabilities: [
    { title: "Web applications", body: "Customer portals and internal tools with clear permissions." },
    { title: "Online stores", body: "Shopify or custom storefronts with cart, checkout, and order tracking." },
    { title: "Business websites", body: "Fast, readable sites that explain the offer and capture inquiries." },
    { title: "CRM, ERP and dashboards", body: "Sales, inventory, and operations in one view." },
    { title: "SaaS and MVPs", body: "Multi-user products with accounts, billing, and room to grow." },
    { title: "APIs and integrations", body: "Payments, email, storage, and the tools you already use." },
    { title: "Machine learning", body: "Prediction and recommendation features, checked against your data." },
  ],
  useCases: [
    "A sales or delivery process no packaged tool represents well",
    "A business run from spreadsheets that has outgrown them",
    "A product idea that needs a maintainable first version",
    "A slow or dated website or store that needs rebuilding",
  ],
  stack: ["TypeScript", "React", "Next.js", "Node.js", "Python", "PostgreSQL", "Shopify", "Cloud hosting"],
  faqs: [
    { question: "Build or buy?", answer: "If a proven product covers most of the need, we recommend it. Custom software is for the parts that set your business apart." },
    { question: "Who owns the code?", answer: "Ownership is set out in the statement of work. We build for handover, not lock-in." },
    { question: "Can we update the content ourselves?", answer: "Yes. We plan an editing approach that matches how your team works." },
  ],
  relatedSlug: "custom-software",
};

export const videoService: ServiceContent = {
  eyebrow: "AI Video Editing",
  title: "Turn raw footage into videos people finish.",
  description:
    "AI-assisted editing with captions, colour, clean voice, and versions sized for your website and social channels.",
  problemTitle: "The business problem",
  problem:
    "Editing by hand is slow. Good footage sits unused, and every platform wants a different length, shape, and caption style.",
  solutionTitle: "Our solution",
  solution:
    "AI handles the rough cut, captions, and clean-up. An editor then reviews pacing, wording, and brand style before anything is published.",
  capabilities: [
    { title: "Rough cuts", body: "The strongest shots selected and cut to the story and music." },
    { title: "Captions", body: "Readable, on-brand captions, checked for wording." },
    { title: "Colour and sound", body: "Matched colour and cleaner voice tracks." },
    { title: "Social versions", body: "Vertical, square, and wide exports from one edit." },
    { title: "Product videos", body: "Short explainers that show how your product or service works." },
    { title: "AI animation", body: "Directed animation where there is no footage to use." },
  ],
  useCases: [
    "Event or product footage that was never edited",
    "Social channels that need a steady flow of short clips",
    "A launch that needs a short explainer",
    "Long interviews that should become highlights",
  ],
  stack: ["Adobe Premiere Pro", "DaVinci Resolve", "After Effects", "AI editing tools", "Captioning"],
  faqs: [
    { question: "Do you shoot video as well?", answer: "Editing is the core service. Filming or direction can be scoped when a project needs it." },
    { question: "Can you work with phone footage?", answer: "Often, yes. We review the material first and tell you what is usable." },
    { question: "Does a person check the edit?", answer: "Yes. AI speeds up the work, and a person reviews it before delivery." },
  ],
  relatedSlug: "video-editing",
};

export const marketingService: ServiceContent = {
  eyebrow: "SEO & Digital Marketing",
  title: "Help the right customers find you.",
  description:
    "Search engine optimisation, local visibility, content, social media, and paid ads, measured together.",
  problemTitle: "The business problem",
  problem:
    "Many businesses are hard to find in search and cannot tell which channel actually brings customers.",
  solutionTitle: "Our solution",
  solution:
    "We start with what your customers search for, fix the site and local listings, then plan content and ads around that demand. Tracking comes before spend. We do not promise rankings.",
  capabilities: [
    { title: "Technical SEO", body: "Speed, indexing, structured data, and site structure." },
    { title: "Local SEO", body: "Business profile and location pages for searches near you." },
    { title: "Content strategy", body: "Pages written to answer what buyers ask." },
    { title: "Google Ads", body: "Search campaigns with clear conversion actions." },
    { title: "Meta Ads", body: "Facebook and Instagram campaigns that can be measured." },
    { title: "Social media and email", body: "A realistic plan you can keep up, with follow-up." },
  ],
  useCases: [
    "A good business that does not appear in local search",
    "Ad spend with no reliable conversion tracking",
    "A new website that needs a search plan",
    "No single view of where visitors come from",
  ],
  stack: ["Search Console", "Analytics", "Google Ads", "Meta Ads", "Schema.org"],
  faqs: [
    { question: "Can you guarantee first-page rankings?", answer: "No. Search results are competitive and change. We work on what can be controlled: site quality, content, and technical health." },
    { question: "How soon will we see results?", answer: "Technical fixes can show quickly. Content takes longer. We discuss timelines after an audit." },
    { question: "Do you require a long contract?", answer: "It depends on the work. Some projects are a one-time audit and fix; others are ongoing." },
  ],
  relatedSlug: "seo-marketing",
};

export const motionService: ServiceContent = {
  eyebrow: "Motion Graphics",
  title: "Make your brand move.",
  description:
    "Animated titles, 3D shapes, explainers, and short brand films with smooth movement and sound.",
  problemTitle: "The business problem",
  problem:
    "Static posts and slides are easy to scroll past, and some ideas are hard to explain without movement.",
  solutionTitle: "Our solution",
  solution:
    "We agree the message and style, sketch key frames, then animate timing and sound until it feels natural. The same visual system carries across your website and social channels.",
  capabilities: [
    { title: "Animated titles", body: "Openers, lower thirds, and transitions in your brand style." },
    { title: "Explainers", body: "Diagrams and interface animation that make a process clear." },
    { title: "3D brand elements", body: "Shapes and product forms that give campaigns a signature look." },
    { title: "Brand films", body: "Short company stories for your site, events, and ads." },
    { title: "Brand visuals", body: "Logo, colour, and layout work that keeps motion consistent." },
    { title: "Exports for every channel", body: "Sized and compressed for web and social." },
  ],
  useCases: [
    "A software or service that is hard to explain in text",
    "A launch that needs more than still images",
    "A website hero that should feel alive without loading slowly",
    "A brand whose posts all look different",
  ],
  stack: ["After Effects", "Blender", "Figma", "Adobe Illustrator", "AI animation tools"],
  faqs: [
    { question: "Do we need an existing brand kit?", answer: "No. We can work from what you have, or set the colours and type first." },
    { question: "Will animation slow down our website?", answer: "It should not. We compress files and load them after the page content." },
    { question: "Can we reuse the pieces later?", answer: "Yes. Handover files can be included in the scope." },
  ],
  relatedSlug: "motion-graphics",
};
