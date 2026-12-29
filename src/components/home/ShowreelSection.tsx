"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { showreel } from "@/content/home";

type Film = (typeof showreel.clips)[number];

/* The video file is requested only after the visitor presses play. */
function Player({ film, sizes }: { film: Film; sizes: string }) {
  const [playing, setPlaying] = useState(false);
  const [width, height] = film.poster.ratio;

  if (playing) {
    return (
      <video
        src={film.video}
        controls
        autoPlay
        playsInline
        aria-label={film.title}
        className="w-full rounded-2xl bg-black"
        style={{ aspectRatio: `${width} / ${height}` }}
      />
    );
  }

  return (
    <div className="relative">
      <ImageSlot {...film.poster} sizes={sizes} />
      {film.video ? (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${film.title}`} className="group absolute inset-0 flex items-center justify-center rounded-2xl">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-black shadow-nav transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
            <Play className="h-5 w-5 translate-x-0.5 fill-current sm:h-6 sm:w-6" aria-hidden />
          </span>
        </button>
      ) : null}
    </div>
  );
}

export function ShowreelSection() {
  return (
    <section className="section-pad border-t border-accent/25 bg-paper">
      <Container>
        <SectionHeading eyebrow={showreel.label} title={showreel.title} description={showreel.text} align="center" />
        <div className="mx-auto mt-10 max-w-5xl">
          <Player film={showreel.main} sizes="(min-width: 1088px) 1024px, 100vw" />
          <ul className="mt-3 grid grid-cols-3 gap-3 sm:mt-6 sm:gap-6">
            {showreel.clips.map((clip) => (
              <li key={clip.title}>
                <Player film={clip} sizes="(min-width: 1088px) 325px, 33vw" />
                <h3 className="mt-3 text-center text-sm font-semibold text-white sm:text-base">{clip.title}</h3>
              </li>
            ))}
          </ul>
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
