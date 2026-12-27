import { ServiceLayout } from "@/components/services/ServiceLayout";
import { aiService } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AI Automation Software",
  description: "AI automation software for lead follow-up, CRM updates, invoices, bookings, and everyday workflows.",
  path: "/services/ai-automation",
});

export default function Page() {
  return <ServiceLayout content={aiService} />;
}
