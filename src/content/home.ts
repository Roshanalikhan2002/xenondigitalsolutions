/* Homepage text. Edit here; the components only handle layout. */
import { homeImages } from "@/content/homepage-images";
import { softwareService } from "@/lib/services";

export const metaDescription =
  "AI automation, custom software and digital marketing for growing US businesses. Start with one workflow and expand when it works.";

export const hero = {
  label: "Xenon Digital Solutions",
  title: "AI Automation, Agents, SEO, Marketing And AI Video Editing",
  text: "Plus custom software and motion graphics. One team that takes repetitive work off your business and brings you more customers.",
  primary: { label: "Book a Consultation", href: "/contact" },
  secondary: { label: "See Our Services", href: "/services" },
};

export const serviceCards = {
  label: "Services",
  title: "Less Manual Work, More Customers",
  text: "Six services, one team. Choose what you need today and add more as you grow.",
  note: "Images show concept projects created by our team.",
  // By project slug. Titles, images and links come from the projects list.
  summaries: {
    "ai-automation-software": "New leads are recorded, answered and booked without manual entry, so nothing waits in an inbox.",
    "ai-agents-chatbots": "Customers receive answers and make bookings at any hour, and your team steps in when it matters.",
    "ai-video-editing": "Raw footage becomes polished, captioned videos, ready for every platform.",
    "custom-software-development": "Software shaped around your process, not a process shaped around your software.",
    "seo-digital-marketing": "Be found by people already searching for what you sell, with results in one clear report.",
    "motion-graphics": "Explain complex ideas in seconds with animation made for your brand.",
  } as Record<string, string>,
};

export const whyChooseUs = {
  title: "One Team For Your Software And Your Growth",
  text: "Most companies hire one vendor to build and another to market. We do both, so your system and your campaigns work toward the same goal.",
};

export const howWeWork = {
  title: "A Clear Process, From First Call To Ongoing Support",
  text: "You always know what is happening, what comes next and what we need from you.",
};

export const clientExpectations = {
  text: "AI should earn your trust. These five habits keep every project clear and under your control.",
};

export const whoWeAre = {
  title: "Engineers, Marketers And Filmmakers In One Team",
  text: "Xenon Digital Solutions is based in Bloomington, Illinois, and works with businesses across the United States and worldwide. We keep our advice practical, our scope written and our communication direct.",
};

export const closing = {
  title: "Which Task Should Your Team Stop Doing?",
  text: "Tell us the one that costs you the most time. We will suggest a practical first step.",
  primary: { label: "Book a Consultation", href: "/contact" },
};

export const solutions = {
  label: "Solutions",
  title: "Software For The Way Your Business Runs",
  text: "When spreadsheets and separate tools slow you down, we build one system that fits.",
  action: "Discuss this solution",
  tabs: [
    {
      id: "rag",
      name: "RAG Knowledge Assistants",
      text: "Your team stops searching through files. Ask a question and receive an answer from your own documents.",
      bullets: ["Answers with source references", "Connected to your files and policies", "Clear handover to a person"],
      image: homeImages.solutionRag,
    },
    {
      id: "crm",
      name: "CRM Systems",
      text: "See every lead, every follow-up and every deal in one place.",
      bullets: ["Lead capture and pipeline", "Automated follow-up", "Clear sales reports"],
      image: homeImages.solutionCrm,
    },
    {
      id: "erp",
      name: "ERP & Operations",
      text: "Orders, inventory, finance and approvals, all working from the same information.",
      bullets: ["Orders and inventory", "Approvals and tasks", "Management dashboards"],
      image: homeImages.solutionErp,
    },
    {
      id: "saas",
      name: "SaaS Products & MVPs",
      text: "Launch a focused first version, learn from real users, then expand.",
      bullets: ["Focused first version", "Accounts and payments", "Built to expand"],
      image: homeImages.solutionSaas,
    },
  ],
};

export const showreel = {
  label: "Film & Motion",
  title: "Advertising And Film, Produced With AI, Directed By People",
  text: "Campaign-quality video without the cost of a traditional film set. Our creative team directs every frame.",
  action: { label: "Explore Video Services", href: "/services/video-editing" },
  // Set `video` to a file path, for example "/videos/showreel.mp4", to show the play button.
  main: { title: "Nora", video: "/videos/nora.mp4", poster: homeImages.showreelPoster },
  clips: [
    { title: "AI Advertisement", video: "/videos/ai-advertisement.mp4", poster: homeImages.clipAdvertisement },
    { title: "Motion Graphics", video: "/videos/motion-graphics.mp4", poster: homeImages.clipMotion },
    { title: "AI Film", video: "/videos/ai-film.mp4", poster: homeImages.clipFilm },
  ],
};

export const industries = {
  label: "Industries",
  title: "Built Around How Your Sector Works",
  text: "Every sector loses time in different places. We begin with yours.",
  items: [
    { name: "Healthcare", text: "Fewer missed appointments and quicker answers to patient inquiries." },
    { name: "Real Estate", text: "Prompt lead follow-up, organized viewings and stronger listings." },
    { name: "Ecommerce & Retail", text: "Smoother orders, faster support and better product marketing." },
    { name: "Professional Services", text: "Simpler client intake, scheduling and invoicing." },
    { name: "Education", text: "Clear admissions answers and dependable student support." },
    { name: "Financial Services", text: "Orderly onboarding, documents and reporting." },
  ],
};

export const waysToStart = {
  label: "Working Together",
  title: "Start Small, Expand When It Works",
  text: "You do not need a large budget or a complete plan to begin.",
  action: { label: "Discuss this option", href: "/contact" },
  options: [
    { name: "First Workflow", text: "We automate one time-consuming task from start to finish. Best for a first project." },
    { name: "Full Build", text: "We deliver a complete platform, application or website to an agreed scope." },
    { name: "Ongoing Partner", text: "One team for continuous development, marketing and content." },
  ],
};

export type Testimonial = { quote: string; name: string; role: string; company: string; photo?: string };

export const clientFeedback = {
  label: "Client Feedback",
  title: "What Our Clients Say",
  // The section stays hidden until a real testimonial is added here.
  testimonials: [] as Testimonial[],
};

export const faq = {
  label: "FAQ",
  title: "Questions Clients Ask First",
  items: [
    {
      question: "What should we automate first?",
      answer: "Start with the task that takes the most time and follows clear steps. We help you identify it in the first conversation.",
    },
    {
      question: "Will this work with our current tools?",
      answer: "In most cases, yes. We review what you already use before recommending anything new.",
    },
    {
      question: "What if the AI makes a mistake?",
      answer: "Where a wrong answer would matter, a person reviews the output before it reaches your customers.",
    },
    {
      question: "How is our data handled?",
      answer: "We agree what data the project needs, who can access it and where it is stored before work begins.",
    },
    {
      question: "What does a project cost?",
      answer: "Cost depends on scope. We agree in writing what will be built, and how success is judged, before you commit.",
    },
    {
      question: "Who owns the finished work?",
      // The same answer as on the Custom Software service page.
      answer: softwareService.faqs.find((item) => item.question === "Who owns the code?")!.answer,
    },
  ],
};
