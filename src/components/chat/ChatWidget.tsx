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
  // How far the visitor has dragged the robot from its corner, and which way its thoughts should open.
  const [place, setPlace] = useState({ x: 0, y: 0, left: false, below: false });
  const robot = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; fromX: number; fromY: number; moved: boolean } | null>(null);
  // Set when a drag ends, so letting go does not also open the chat.
  const dragged = useRef(false);

  // Moves the robot, keeping all of it on the screen.
  function moveTo(x: number, y: number) {
    const box = robot.current;
    if (!box) return;
    // offsetLeft and offsetTop are the corner position, without the drag applied.
    const nextX = Math.min(Math.max(x, -box.offsetLeft), document.documentElement.clientWidth - box.offsetLeft - box.offsetWidth);
    const nextY = Math.min(Math.max(y, -box.offsetTop), window.innerHeight - box.offsetTop - box.offsetHeight);
    setPlace({
      x: nextX,
      y: nextY,
      left: box.offsetLeft + nextX + box.offsetWidth / 2 < window.innerWidth / 2,
      below: box.offsetTop + nextY < 180,
    });
  }

  // A smaller window must not leave the robot outside it.
  useEffect(() => {
    const onResize = () => setPlace({ x: 0, y: 0, left: false, below: false });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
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

  return (
    <>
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
      <div ref={robot} className="fixed bottom-4 right-4 z-40 h-20 w-20 sm:bottom-6 sm:right-6" style={{ transform: `translate(${place.x}px, ${place.y}px)` }}>
      {!open && !ideasOff && idea >= 0 ? (
        // The key restarts the pop animation for every new idea.
        <div key={idea} className={cn("thought-pop absolute whitespace-nowrap", place.left ? "left-0" : "right-0", place.below ? "top-full mt-3" : "bottom-full mb-8")}>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="block rounded-full border-2 border-accent px-5 py-3 text-[0.95rem] font-extrabold leading-5 text-accent [text-shadow:0_1px_3px_#000,0_0_12px_#000] transition-transform duration-300 hover:scale-105"
          >
            {chat.ideas[idea]}?
          </button>
          <span className={cn("absolute h-3 w-3 rounded-full border-2 border-accent", place.left ? "left-8" : "right-8", place.below ? "-top-3" : "-bottom-3")} aria-hidden />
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
          drag.current = { x: event.clientX, y: event.clientY, fromX: place.x, fromY: place.y, moved: false };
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
        onPointerUp={() => {
          dragged.current = drag.current?.moved ?? false;
          drag.current = null;
        }}
        onPointerCancel={() => (drag.current = null)}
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
