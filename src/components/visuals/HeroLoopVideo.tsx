"use client";

import { useEffect, useRef, useState } from "react";

const PLAYBACK_RATE = 0.65;
const DESKTOP_SRC = "/hero/hero-desktop.mp4";
const MOBILE_SRC = "/hero/hero-mobile.mp4";

export function HeroLoopVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    // Data saver, very slow links and reduced motion keep the still frame and download nothing.
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
      .connection;
    if (connection?.saveData || connection?.effectiveType?.includes("2g")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const desktop = window.matchMedia("(min-width: 1024px)");

    const start = () => {
      const next = desktop.matches ? DESKTOP_SRC : MOBILE_SRC;
      if (video.getAttribute("src") !== next) video.src = next;
      video.playbackRate = PLAYBACK_RATE;
      video.play().catch(() => {});
    };

    const onPlaying = () => {
      video.playbackRate = PLAYBACK_RATE;
      setPlaying(true);
    };

    // Wait until the page itself has finished loading so the video never delays it.
    let timer = 0;
    const schedule = () => {
      timer = window.setTimeout(() => {
        start();
        desktop.addEventListener("change", start);
      }, 300);
    };

    video.addEventListener("playing", onPlaying);
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", schedule);
      desktop.removeEventListener("change", start);
      video.removeEventListener("playing", onPlaying);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
    />
  );
}
