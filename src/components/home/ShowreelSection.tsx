"use client";

import { useCallback, useState } from "react";
import { Play } from "lucide-react";
import { LoopingClip } from "@/components/home/LoopingClip";
import { VideoModal } from "@/components/home/VideoModal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { showreel } from "@/content/home";

type Film = (typeof showreel.clips)[number];

// The main film is 16:9. Its thumbnail box is cut a little wider than that.
const VIDEO_RATIO = [16, 9] as const;

/* The video file is requested only after the visitor presses play. */
function Player({ film, sizes }: { film: Film; sizes: string }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <div className="relative">
      <ImageSlot {...film.poster} sizes={sizes} />
      {film.video ? (
        <button type="button" onClick={() => setOpen(true)} aria-label={`Play ${film.title}`} aria-haspopup="dialog" className="group absolute inset-0 flex items-center justify-center rounded-2xl">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-black shadow-nav transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
            <Play className="h-6 w-6 translate-x-0.5 fill-current sm:h-8 sm:w-8" aria-hidden />
          </span>
        </button>
      ) : null}
      {open ? <VideoModal src={film.video} poster={film.poster.src} title={film.title} ratio={film.poster === showreel.main.poster ? VIDEO_RATIO : film.poster.ratio} onClose={close} /> : null}
    </div>
  );
}

export function ShowreelSection() {
  return (
    <section className="section-pad border-t border-accent/25 bg-paper">
      <Container>
        <SectionHeading eyebrow={showreel.label} title={showreel.title} description={showreel.text} align="center" />
        <div className="mx-auto mt-10 max-w-5xl">
          {/* Sized by the screen height too, so the whole film shows below the header. The clips match its width. */}
          <div className="mx-auto max-w-[max(20rem,calc((100svh-11rem)*1.96))]">
            <Player film={showreel.main} sizes="(min-width: 1088px) 1024px, 100vw" />
            <ul className="mt-3 grid grid-cols-3 gap-3 sm:mt-6 sm:gap-6">
              {showreel.clips.map((clip) => (
                <li key={clip.title}>
                  {clip.video ? (
                    <LoopingClip src={clip.video} poster={clip.poster.src} title={clip.title} ratio={clip.poster.ratio} />
                  ) : (
                    <Player film={clip} sizes="(min-width: 1088px) 325px, 33vw" />
                  )}
                  <h3 className="mt-3 text-center text-sm font-semibold text-white sm:text-base">{clip.title}</h3>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 flex justify-center">
            <Button href={showreel.action.href} variant="secondary" className="hover:!border-accent hover:!text-accent">
              {showreel.action.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
