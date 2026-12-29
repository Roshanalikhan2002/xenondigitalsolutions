import { HomePage } from "@/components/home/HomePage";
import { metaDescription } from "@/content/home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Home",
  description: metaDescription,
  path: "/",
});

export default function Page() {
  return <HomePage />;
}
