import Link from "next/link";
import { Bot, Clapperboard, Code2, Cpu, LineChart, Shapes } from "lucide-react";

const strip = [
  { label: "AI Automation", icon: Cpu, href: "/services/ai-automation" },
  { label: "AI Agents & Chatbots", icon: Bot, href: "/services/ai-agents-chatbots" },
  { label: "Custom Software", icon: Code2, href: "/services/custom-software" },
  { label: "SEO & Marketing", icon: LineChart, href: "/services/seo-marketing" },
  { label: "AI Video Editing", icon: Clapperboard, href: "/services/video-editing" },
  { label: "Motion Graphics", icon: Shapes, href: "/services/motion-graphics" },
];

export function CapabilityStrip({ className }: { className?: string }) {
  return (
    <section className={className ?? "marquee bg-navy pb-8 sm:pb-12"} aria-label="Capabilities">
      <div className="marquee-track">
        {/* Two identical halves: the track moves left by one half, then loops without a jump. */}
        {[0, 1].map((half) => (
          <ul key={half} className="flex flex-1 shrink-0" aria-hidden={half === 1}>
            {[...strip, ...strip].map((item, index) => {
              const duplicate = half === 1 || index >= strip.length;
              return (
                <li key={index} className="min-w-[13rem] flex-1 sm:min-w-[15rem]" aria-hidden={duplicate}>
                  <Link
                    href={item.href}
                    tabIndex={duplicate ? -1 : undefined}
                    className="flex h-full items-center justify-center gap-3 whitespace-nowrap px-4 py-5 text-sm font-medium text-white"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-black">
                      <item.icon className="h-[1.125rem] w-[1.125rem]" aria-hidden />
                    </span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </section>
  );
}
