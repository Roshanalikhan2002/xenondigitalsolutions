"use client";

import { useEffect, useRef, useState } from "react";
import { Outfit } from "next/font/google";
import Image from "next/image";
import { Bot, Send, X } from "lucide-react";
import { SendError } from "@/components/forms/SendError";
import { Button } from "@/components/ui/Button";
import { chat } from "@/content/chat";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const empty = { fullName: "", email: "", phone: "", description: "", website: "" };

// A rounder typeface than the rest of the site, used only inside this box.
const chatFont = Outfit({ subsets: ["latin"], display: "swap" });

// 16px text on phones stops iOS zooming in when a field is tapped.
const field =
  "block w-full rounded-xl border border-line bg-navy px-3 py-2 text-base leading-5 text-ink outline-none transition-colors placeholder:text-muted focus:border-accent sm:text-sm";

// "undelivered" means nothing reached the team, so the visitor is offered email and WhatsApp instead.
type Status = "idle" | "sending" | "sent" | "undelivered";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState(empty);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [failure, setFailure] = useState("");
  // Indexes of the ready-made questions already asked, in order.
  const [asked, setAsked] = useState<number[]>([]);
  const [showForm, setShowForm] = useState(false);
  const latest = useRef<HTMLDivElement>(null);
  // Which idea the robot is thinking; -1 until the first one appears.
  const [idea, setIdea] = useState(-1);
  const [ideasOff, setIdeasOff] = useState(false);
  // When the box was first opened, to tell people from scripts that submit instantly.
  const openedAt = useRef(0);
  const firstField = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  // How far the robot has been pulled from its corner, and the corner's centre, where the rope is tied.
  const [pull, setPull] = useState({ x: 0, y: 0, homeX: 0, homeY: 0 });
  const away = pull.x !== 0 || pull.y !== 0;
  const robot = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; fromX: number; fromY: number; moved: boolean } | null>(null);
  // The running frame of the spring that takes the robot home.
  const spring = useRef(0);
  // Set when a drag ends, so letting go does not also open the chat.
  const dragged = useRef(false);

  // Moves the robot with the pointer, keeping all of it on the screen.
  function moveTo(x: number, y: number) {
    const box = robot.current;
    if (!box) return;
    // offsetLeft and offsetTop are the corner position, without the pull applied.
    setPull({
      x: Math.min(Math.max(x, -box.offsetLeft), document.documentElement.clientWidth - box.offsetLeft - box.offsetWidth),
      y: Math.min(Math.max(y, -box.offsetTop), window.innerHeight - box.offsetTop - box.offsetHeight),
      homeX: box.offsetLeft + box.offsetWidth / 2,
      homeY: box.offsetTop + box.offsetHeight / 2,
    });
  }

  // Lets go of the rope: the robot flies back, overshoots a little and settles.
  function release() {
    if (!drag.current) return;
    dragged.current = drag.current.moved;
    drag.current = null;
    if (!dragged.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setPull((current) => ({ ...current, x: 0, y: 0 }));

    let { x, y } = pull;
    let speedX = 0;
    let speedY = 0;
    let before = performance.now();
    const step = (now: number) => {
      // A tab left in the background must not make the spring jump.
      const time = Math.min(Math.max(now - before, 0) / 1000, 0.032);
      before = now;
      // Stiffness 260 pulls towards the corner; damping 15 leaves a small bounce.
      speedX += (-260 * x - 15 * speedX) * time;
      speedY += (-260 * y - 15 * speedY) * time;
      x += speedX * time;
      y += speedY * time;
      const resting = Math.hypot(x, y) < 0.5 && Math.hypot(speedX, speedY) < 10;
      setPull((current) => ({ ...current, x: resting ? 0 : x, y: resting ? 0 : y }));
      if (!resting) spring.current = requestAnimationFrame(step);
    };
    spring.current = requestAnimationFrame(step);
  }

  // A resized window moves the corner, so the robot goes straight back to it.
  useEffect(() => {
    const onResize = () => {
      cancelAnimationFrame(spring.current);
      drag.current = null;
      setPull({ x: 0, y: 0, homeX: 0, homeY: 0 });
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(spring.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    openedAt.current ||= Date.now();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open || ideasOff) return;
    const first = window.setTimeout(() => setIdea((current) => Math.max(current, 0)), 2000);
    const next = window.setInterval(() => setIdea((current) => (current + 1) % chat.ideas.length), 4500);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(next);
    };
  }, [open, ideasOff]);

  useEffect(() => {
    if (showForm) firstField.current?.focus();
  }, [showForm]);

  // Keeps the newest answer in view.
  useEffect(() => {
    latest.current?.scrollIntoView({ block: "nearest" });
  }, [asked]);

  function update(key: keyof typeof empty, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setError("");
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!values.fullName.trim() || !values.description.trim()) return setError("Enter your name and a short message.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) return setError("Enter a valid email address.");

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source: "chat", elapsed: Date.now() - openedAt.current }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (response.ok && data.ok === true) return setStatus("sent");
      setFailure(data.error ?? "Your message could not be sent.");
      setStatus("undelivered");
    } catch {
      setFailure("Your message could not be sent.");
      setStatus("undelivered");
    }
  }

  const whatsappLink = `${site.whatsapp.url}?text=${encodeURIComponent(
    [
      "New inquiry from the website",
      `Name: ${values.fullName}`,
      `Email: ${values.email}`,
      values.phone ? `Phone: ${values.phone}` : "",
      `Message: ${values.description}`,
    ]
      .filter(Boolean)
      .join("\n"),
  )}`;

  // The rope sags while it is slack, and gets straighter and thinner as it is stretched.
  const length = Math.hypot(pull.x, pull.y);
  const width = Math.max(3, 11 - length / 80);
  const rope = `M ${pull.homeX} ${pull.homeY} Q ${pull.homeX + pull.x / 2} ${pull.homeY + pull.y / 2 + Math.max(0, 240 - length) * 0.2} ${pull.homeX + pull.x} ${pull.homeY + pull.y}`;

  return (
    <>
      {away ? (
        <svg className="pointer-events-none fixed inset-0 z-[39] h-full w-full" aria-hidden>
          <g className="fill-none" strokeLinecap="round">
            <path d={rope} className="stroke-accent" strokeWidth={width} />
            {/* Light twists along the middle make the line read as a rope. */}
            <path d={rope} className="stroke-white/40" strokeWidth={width * 0.6} strokeDasharray="2 9" />
          </g>
          {/* The sticky patch that holds the rope to the corner. */}
          <circle cx={pull.homeX} cy={pull.homeY} r={width + 3} className="fill-accent" />
        </svg>
      ) : null}
      {open ? (
        <div
          id="chat-box"
          role="dialog"
          aria-label="Chat with us"
          className={cn(
            chatFont.className,
            "shimmer fixed bottom-[6.5rem] right-4 z-50 flex max-h-[calc(100dvh-var(--header-h)-7.5rem)] w-[min(19rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-accent/40 bg-navy-800 shadow-[0_18px_50px_rgba(249,112,35,0.22)] sm:bottom-[7.5rem] sm:right-6",
          )}
        >
          <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-accent to-accent-600 px-4 py-2.5 text-black">
            <p className="flex items-center gap-2 text-base font-semibold tracking-wide">
              <Bot className="h-5 w-5" aria-hidden /> {site.shortName} Assistant
            </p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="rounded p-1">
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <div className="overflow-y-auto p-3" aria-live="polite">
            {status === "sent" ? (
              <p className="rounded-lg bg-navy-700 p-4 text-sm leading-6 text-white">
                {chat.thanks}
              </p>
            ) : status === "undelivered" ? (
              <div className="space-y-3">
                <SendError message={failure} whatsappHref={whatsappLink} />
                <Button variant="secondary" className="w-full" onClick={() => setStatus("idle")}>
                  Try again
                </Button>
              </div>
            ) : !showForm ? (
              <div className="space-y-2 text-sm leading-5">
                <p className="rounded-2xl rounded-tl-sm bg-navy-700 p-3 text-white">{chat.greeting}</p>
                {asked.map((index) => (
                  <div key={index} className="space-y-2">
                    <p className="ml-8 rounded-2xl rounded-tr-sm bg-accent p-3 font-medium text-black">{chat.questions[index].question}</p>
                    <p className="mr-4 rounded-2xl rounded-tl-sm bg-navy-700 p-3 text-white">{chat.questions[index].answer}</p>
                  </div>
                ))}
                <div ref={latest} className="flex flex-wrap gap-2 pt-1">
                  {chat.questions.map((item, index) =>
                    asked.includes(index) ? null : (
                      <button
                        key={item.question}
                        type="button"
                        onClick={() => setAsked([...asked, index])}
                        className="rounded-full border-2 border-accent bg-accent/10 px-3.5 py-1.5 text-left text-xs font-medium text-white transition duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-black hover:shadow-[0_4px_14px_rgba(249,112,35,0.5)]"
                      >
                        {item.question}
                      </button>
                    ),
                  )}
                </div>
                {/* Stays at the bottom of the box while the questions scroll. */}
                <div className="sticky -bottom-3 -mx-3 bg-navy-800 px-3 py-3">
                  <Button className="w-full !rounded-xl" onClick={() => setShowForm(true)}>
                    {chat.cta}
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-2 text-white">
                <button type="button" onClick={() => setShowForm(false)} className="px-1 text-xs font-medium text-accent">
                  ← Back to questions
                </button>
                <p className="px-1 text-sm leading-5 text-muted">{chat.formIntro}</p>
                <input ref={firstField} className={field} aria-label="Name" placeholder="Your name" autoComplete="name" maxLength={120} value={values.fullName} onChange={(e) => update("fullName", e.target.value)} />
                <input className={field} aria-label="Email" placeholder="Email address" type="email" autoComplete="email" maxLength={200} value={values.email} onChange={(e) => update("email", e.target.value)} />
                <input className={field} aria-label="Phone (optional)" placeholder="Phone (optional)" type="tel" autoComplete="tel" maxLength={40} value={values.phone} onChange={(e) => update("phone", e.target.value)} />
                <textarea className={cn(field, "h-16 resize-none")} aria-label="What do you need?" placeholder="What do you need?" maxLength={5000} value={values.description} onChange={(e) => update("description", e.target.value)} />
                {/* Honeypot: hidden from people, filled in by bots. */}
                <input className="absolute -left-[9999px]" tabIndex={-1} autoComplete="off" aria-hidden value={values.website} onChange={(e) => update("website", e.target.value)} />
                {error ? <p className="px-1 text-xs text-red-400">{error}</p> : null}
                <Button type="submit" disabled={status === "sending"} className="w-full gap-2 !rounded-xl">
                  <Send className="h-4 w-4" aria-hidden /> {status === "sending" ? "Sending…" : "Send inquiry"}
                </Button>
              </form>
            )}
          </div>
        </div>
      ) : null}
      <div ref={robot} className="fixed bottom-4 right-4 z-40 h-20 w-20 sm:bottom-6 sm:right-6" style={{ transform: `translate(${pull.x}px, ${pull.y}px)` }}>
      {!open && !away && !ideasOff && idea >= 0 ? (
        // The key restarts the pop animation for every new idea.
        <div key={idea} className="thought-pop absolute bottom-full right-0 mb-8 whitespace-nowrap">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="block rounded-full border-2 border-accent px-5 py-3 text-[0.95rem] font-extrabold leading-5 text-accent [text-shadow:0_1px_3px_#000,0_0_12px_#000] transition-transform duration-300 hover:scale-105"
          >
            {chat.ideas[idea]}?
          </button>
          <span className="absolute -bottom-3 right-8 h-3 w-3 rounded-full border-2 border-accent" aria-hidden />
          <button
            type="button"
            onClick={() => setIdeasOff(true)}
            aria-label="Hide these messages"
            className="absolute -left-1.5 -top-1.5 rounded-full bg-black/80 p-1 text-white"
          >
            <X className="h-3 w-3" aria-hidden />
          </button>
        </div>
      ) : null}
      <button
        ref={toggle}
        type="button"
        onPointerDown={(event) => {
          dragged.current = false;
          if (event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          // Catching the robot mid-bounce stops the spring where it is.
          cancelAnimationFrame(spring.current);
          drag.current = { x: event.clientX, y: event.clientY, fromX: pull.x, fromY: pull.y, moved: away };
        }}
        onPointerMove={(event) => {
          const start = drag.current;
          if (!start) return;
          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          // A few pixels of wobble is still a click.
          if (!start.moved && Math.hypot(dx, dy) < 6) return;
          start.moved = true;
          moveTo(start.fromX + dx, start.fromY + dy);
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onClick={() => {
          if (dragged.current) {
            dragged.current = false;
            return;
          }
          // A finished conversation starts fresh the next time the box is opened.
          if (!open && status === "sent") {
            setValues(empty);
            setStatus("idle");
            setAsked([]);
            setShowForm(false);
          }
          if (!open && status === "undelivered") setStatus("idle");
          setOpen(!open);
        }}
        aria-expanded={open}
        aria-controls="chat-box"
        aria-label={open ? "Close the inquiry box" : "Open the inquiry box"}
        className="flex h-20 w-20 cursor-grab touch-none select-none items-center justify-center rounded-full transition-transform duration-300 hover:scale-110 active:cursor-grabbing"
      >
        {/* The picture is animated, and the button already has its own label. */}
        <Image src="/chat-robot.webp" draggable={false} alt="" width={160} height={168} className="h-full w-full object-contain drop-shadow-[0_6px_14px_rgba(249,112,35,0.45)]" />
      </button>
      </div>
    </>
  );
}
