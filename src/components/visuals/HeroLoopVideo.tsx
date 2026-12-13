"use client";

import { useEffect, useRef } from "react";

const PLAYBACK_RATE = 0.65;
const DESKTOP_SRC = "/hero/xenon-hero-loop.mp4";
const MOBILE_SRC = "/hero/xenon-hero-loop-mobile.mp4";

export function HeroLoopVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyRate = () => {
      if (video.playbackRate !== PLAYBACK_RATE) {
        video.playbackRate = PLAYBACK_RATE;
      }
    };

    const sync = () => {
      if (motion.matches) {
        video.pause();
        if (video.getAttribute("src")) {
          video.removeAttribute("src");
          video.load();
        }
        return;
      }

      const next = desktop.matches ? DESKTOP_SRC : MOBILE_SRC;
      if (video.getAttribute("src") !== next) {
        video.src = next;
      }
      applyRate();
      const pending = video.play();
      if (pending) pending.catch(() => {});
    };

    sync();
    video.addEventListener("loadedmetadata", applyRate);
    video.addEventListener("play", applyRate);
    desktop.addEventListener("change", sync);
    motion.addEventListener("change", sync);

    return () => {
      video.removeEventListener("loadedmetadata", applyRate);
      video.removeEventListener("play", applyRate);
      desktop.removeEventListener("change", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="hero-loop-video absolute inset-0 h-full w-full object-cover"
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
    />
  );
}
