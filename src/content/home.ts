/* Text for the new homepage sections. Edit here; the components only handle layout. */
import { homeImages } from "@/content/homepage-images";

export const solutions = {
  label: "Solutions",
  title: "Software For The Way Your Business Runs",
  text: "Purpose-built platforms that connect your information, your team and your customers.",
  action: "Discuss this solution",
  tabs: [
    {
      id: "rag",
      name: "RAG Knowledge Assistants",
      text: "Give your team and customers accurate answers drawn from your own documents.",
      bullets: ["Answers with source references", "Connected to your files and policies", "Clear handover to a person"],
      image: homeImages.solutionRag,
    },
    {
      id: "crm",
      name: "CRM Systems",
      text: "Manage leads, follow-up and reporting in one place, shaped around your sales process.",
      bullets: ["Lead capture and pipeline", "Automated follow-up", "Clear sales reports"],
      image: homeImages.solutionCrm,
    },
    {
      id: "erp",
      name: "ERP & Operations",
      text: "Connect orders, inventory, finance and approvals so every department works from the same information.",
      bullets: ["Orders and inventory", "Approvals and tasks", "Management dashboards"],
      image: homeImages.solutionErp,
    },
    {
      id: "saas",
      name: "SaaS Products & MVPs",
      text: "Turn a product idea into working software that customers can use and pay for.",
      bullets: ["Focused first version", "Accounts and payments", "Built to expand"],
      image: homeImages.solutionSaas,
    },
  ],
};

export const showreel = {
  label: "Film & Motion",
  title: "Advertising And Film, Produced With AI, Directed By People",
  text: "From short-form advertisements to cinematic brand films, every frame is guided by a creative team.",
  action: { label: "Explore Video Services", href: "/services/video-editing" },
  // Set `video` to a file path, for example "/videos/showreel.mp4", to show the play button.
  main: { title: "Showreel", video: "", poster: homeImages.showreelPoster },
  clips: [
    { title: "AI Advertisement", video: "", poster: homeImages.clipAdvertisement },
    { title: "Motion Graphics", video: "", poster: homeImages.clipMotion },
    { title: "AI Film", video: "", poster: homeImages.clipFilm },
  ],
};

export const industries = {
  label: "Industries",
  title: "Built Around How Your Sector Works",
  items: [
    { name: "Healthcare", text: "Appointment requests, reminders and patient inquiries." },
    { name: "Real Estate", text: "Lead follow-up, viewings and listing content." },
    { name: "Ecommerce & Retail", text: "Orders, customer support and product marketing." },
    { name: "Professional Services", text: "Client intake, scheduling and invoicing." },
    { name: "Education", text: "Admissions inquiries, student support and course content." },
    { name: "Financial Services", text: "Client onboarding, document handling and reporting." },
  ],
};
