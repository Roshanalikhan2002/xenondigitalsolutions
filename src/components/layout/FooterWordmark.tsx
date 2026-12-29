"use client";

import { useEffect, useRef } from "react";

/* The viewBox is as wide as the word and as tall as its capitals, so it fills any screen width. */
const WIDTH = 1000;
const HEIGHT = 240;
const SPOT_RADIUS = 190;
/* How long a tap stays lit after the finger lifts. */
const TOUCH_LINGER_MS = 900;

const word = {
  x: 4,
  y: 232,
  textLength: WIDTH - 8,
  lengthAdjust: "spacingAndGlyphs" as const,
  fontSize: 300,
  fontWeight: 800,
};

/** Oversized XENON under the footer. The part under the pointer or finger lights up orange and shines. */
export function FooterWordmark() {
  const svgRef = useRef<SVGSVGElement>(null);
  const spotRef = useRef<SVGCircleElement>(null);
  const hotRef = useRef<SVGCircleElement>(null);
  const litRef = useRef<SVGGElement>(null);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function light(event: React.PointerEvent<SVGSVGElement>) {
    const matrix = svgRef.current?.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    for (const circle of [spotRef.current, hotRef.current]) {
      circle?.setAttribute("cx", String(point.x));
      circle?.setAttribute("cy", String(point.y));
    }
    window.clearTimeout(timer.current);
    if (litRef.current) litRef.current.style.opacity = "1";
  }

  function dim(delay: number) {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (litRef.current) litRef.current.style.opacity = "0";
    }, delay);
  }

  function release(event: React.PointerEvent<SVGSVGElement>) {
    if (event.pointerType !== "mouse") dim(TOUCH_LINGER_MS);
  }

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      aria-hidden
      focusable="false"
      /* pan-y keeps the page scrollable while a sideways swipe paints the letters. */
      className="block h-auto w-full touch-pan-y select-none [-webkit-tap-highlight-color:transparent]"
      onPointerEnter={light}
      onPointerDown={light}
      onPointerMove={light}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={(event) => dim(event.pointerType === "mouse" ? 0 : TOUCH_LINGER_MS)}
    >
      <defs>
        <radialGradient id="wordmark-fade">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.45" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wordmark-hot">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="0.35" stopColor="#FFC49A" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFC49A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wordmark-streak">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="wordmark-spot" maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={HEIGHT}>
          <circle ref={spotRef} cx={-SPOT_RADIUS} cy="0" r={SPOT_RADIUS} fill="url(#wordmark-fade)" />
        </mask>
        <clipPath id="wordmark-letters">
          <text {...word}>XENON</text>
        </clipPath>
      </defs>

      {/* The unlit word. Transparent gaps still receive the pointer, so the light never flickers. */}
      <rect width={WIDTH} height={HEIGHT} fill="transparent" />
      <text {...word} fill="rgba(255,255,255,0.1)">
        XENON
      </text>

      <g ref={litRef} className="pointer-events-none opacity-0 transition-opacity duration-500">
        <g className="[filter:drop-shadow(0_0_10px_rgba(249,112,35,0.7))]">
          <g mask="url(#wordmark-spot)">
            <g clipPath="url(#wordmark-letters)">
              <rect width={WIDTH} height={HEIGHT} fill="#F97023" />
              <circle ref={hotRef} cx={-SPOT_RADIUS} cy="0" r={SPOT_RADIUS * 0.6} fill="url(#wordmark-hot)" />
              <g className="wordmark-streak">
                <rect x="-160" y="-40" width="120" height={HEIGHT + 80} fill="url(#wordmark-streak)" transform="skewX(-20)" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
