import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";

export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  if (project.image) {
    return (
      <div className={cn("relative aspect-[16/10] overflow-hidden", className)}>
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transform-none"
          style={{ objectPosition: project.imagePosition }}
        />
      </div>
    );
  }

  return (
    <div
      className={cn("relative aspect-[16/10] overflow-hidden", className)}
      style={{ background: `linear-gradient(145deg, #0A0A0A 0%, ${project.accent} 140%)` }}
      aria-hidden
    >
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 0, transparent 28%)" }} />
      <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transform-none">
        <rect x="48" y="56" width="360" height="220" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.16)" />
        <rect x="72" y="84" width="180" height="10" rx="5" fill="rgba(255,255,255,0.35)" />
        <rect x="72" y="110" width="260" height="8" rx="4" fill="rgba(255,255,255,0.18)" />
        <rect x="72" y="128" width="220" height="8" rx="4" fill="rgba(255,255,255,0.12)" />
        <rect x="72" y="170" width="88" height="64" rx="8" fill="rgba(255,255,255,0.1)" />
        <rect x="172" y="170" width="88" height="64" rx="8" fill="rgba(255,255,255,0.1)" />
        <rect x="272" y="170" width="88" height="64" rx="8" fill="rgba(255,255,255,0.1)" />
        <circle cx="500" cy="130" r="54" fill={project.accent} opacity="0.85" />
        <circle cx="560" cy="230" r="34" fill="rgba(255,255,255,0.12)" />
        <path d="M470 250 C510 210, 540 280, 590 240" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
      </svg>
    </div>
  );
}
