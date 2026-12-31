"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

const FADE_MS = 300;

/* A full-screen player on a black background. It fades in, plays at once, and fades out on close. */
export function VideoModal({ src, poster, title, ratio, onClose }: { src: string; poster?: string; title: string; ratio: readonly [number, number]; onClose: () => void }) {
  const [width, height] = ratio;
  const [shown, setShown] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number>();

  const close = useCallback(() => {
    videoRef.current?.pause();
    setShown(false);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(onClose, FADE_MS);
  }, [onClose]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const frame = requestAnimationFrame(() => setShown(true));
    // Some browsers refuse to start with sound. The controls stay visible for that case.
    videoRef.current?.play().catch(() => {});

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer.current);
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;
      // Keep the keyboard inside the player: move between the close button and the video.
      event.preventDefault();
      (document.activeElement === closeRef.current ? videoRef.current : closeRef.current)?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(event) => event.target === event.currentTarget && close()}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 transition-opacity duration-300 sm:p-10 ${shown ? "opacity-100" : "opacity-0"}`}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={close}
        aria-label="Close video"
        className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-accent hover:text-black sm:right-6 sm:top-6"
      >
        <X className="h-5 w-5" aria-hidden />
      </button>
      <video
        ref={videoRef}
        aria-label={title}
        src={src}
        poster={poster}
        controls
        autoPlay
        playsInline
        style={{ aspectRatio: `${width} / ${height}`, maxWidth: `min(72rem, calc((100vh - 8rem) * ${width / height}))` }}
        className={`w-full rounded-xl bg-black transition-transform duration-300 ${shown ? "scale-100" : "scale-95"}`}
      />
    </div>,
    document.body,
  );
}
