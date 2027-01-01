"use client";

import { useEffect, useRef } from "react";

/* A silent clip that repeats by itself. It downloads and plays only while it is near the screen. */
export function LoopingClip({ src, poster, title, ratio }: { src: string; poster: string; title: string; ratio: readonly [number, number] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [width, height] = ratio;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Browsers allow a video to start by itself only when it is muted.
    video.muted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "200px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return <video ref={ref} src={src} poster={poster} aria-label={title} muted loop playsInline preload="none" className="block w-full rounded-2xl bg-navy-800 object-cover" style={{ aspectRatio: `${width} / ${height}` }} />;
}
