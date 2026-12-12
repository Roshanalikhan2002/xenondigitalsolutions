import { HomePage } from "@/components/home/HomePage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Home",
  description:
    "Xenon Digital Solutions helps businesses automate operations, build custom software, and grow online through AI, engineering, and digital marketing.",
  path: "/",
});

export default function Page() {
  return <HomePage />;
}
