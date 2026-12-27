import { ServiceLayout } from "@/components/services/ServiceLayout";
import { agentService } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AI Agents & Chatbots",
  description: "AI agents and chatbots that answer customers on website, phone, and social channels, with human handover.",
  path: "/services/ai-agents-chatbots",
});

export default function Page() {
  return <ServiceLayout content={agentService} />;
}
