"use client";

import { useEffect, useRef, useState } from "react";
import { budgetRanges, serviceInterests, site } from "@/lib/site";
import { SendError } from "@/components/forms/SendError";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Fields = {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  website: string;
};

const empty: Fields = {
  fullName: "",
  email: "",
  company: "",
  phone: "",
  service: "",
  budget: "",
  description: "",
  website: "",
};

function validate(values: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (!values.fullName.trim()) errors.fullName = "Enter your full name.";
  if (!values.email.trim()) errors.email = "Enter a business email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";
  if (!values.company.trim()) errors.company = "Enter your company name.";
  if (!values.service) errors.service = "Select a service.";
  if (!values.description.trim()) errors.description = "Describe the project.";
  else if (values.description.trim().length < 20) errors.description = "Please add a little more detail (at least 20 characters).";
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  // When the form appeared, to tell people from scripts that submit instantly.
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, elapsed: Date.now() - openedAt.current }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (response.ok && data.ok === true) {
        setValues(empty);
        setStatus("sent");
        return;
      }
      setStatus("error");
      setMessage(data.error ?? "Your message could not be sent.");
    } catch {
      setStatus("error");
      setMessage("Your message could not be sent. Check your connection and try again.");
    }
  }

  const fieldClass =
    "mt-1.5 w-full rounded-md border border-line bg-navy px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent";

  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-2xl border border-line bg-navy-700 p-5 shadow-card sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-white">
          Full name
          <input
            className={cn(fieldClass, errors.fullName && "border-red-500")}
            name="fullName"
            autoComplete="name"
            value={values.fullName}
            onChange={(event) => update("fullName", event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
          />
          {errors.fullName ? (
            <span id="fullName-error" className="mt-1 block text-xs text-red-400">
              {errors.fullName}
            </span>
          ) : null}
        </label>
        <label className="block text-sm font-medium text-white">
          Business email
          <input
            className={cn(fieldClass, errors.email && "border-red-500")}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? (
            <span id="email-error" className="mt-1 block text-xs text-red-400">
              {errors.email}
            </span>
          ) : null}
        </label>
        <label className="block text-sm font-medium text-white">
          Company name
          <input
            className={cn(fieldClass, errors.company && "border-red-500")}
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            aria-invalid={Boolean(errors.company)}
          />
          {errors.company ? <span className="mt-1 block text-xs text-red-400">{errors.company}</span> : null}
        </label>
        <label className="block text-sm font-medium text-white">
          Phone <span className="font-normal text-muted">(optional)</span>
          <input
            className={fieldClass}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
          />
        </label>
        <label className="block text-sm font-medium text-white">
          Service interested in
          <select
            className={cn(fieldClass, errors.service && "border-red-500")}
            name="service"
            value={values.service}
            onChange={(event) => update("service", event.target.value)}
          >
            <option value="">Select a service</option>
            {serviceInterests.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.service ? <span className="mt-1 block text-xs text-red-400">{errors.service}</span> : null}
        </label>
        <label className="block text-sm font-medium text-white">
          Estimated budget <span className="font-normal text-muted">(optional)</span>
          <select className={fieldClass} name="budget" value={values.budget} onChange={(event) => update("budget", event.target.value)}>
            <option value="">Select a range</option>
            {budgetRanges.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="mt-4 block text-sm font-medium text-white">
        Project description
        <textarea
          className={cn(fieldClass, "min-h-32 resize-y", errors.description && "border-red-500")}
          name="description"
          value={values.description}
          onChange={(event) => update("description", event.target.value)}
        />
        {errors.description ? <span className="mt-1 block text-xs text-red-400">{errors.description}</span> : null}
      </label>
      <div className="absolute -left-[9999px]" aria-hidden>
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => update("website", event.target.value)} />
        </label>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" disabled={status === "loading"} size="lg">
          {status === "loading" ? "Submitting…" : "Submit Project Inquiry"}
        </Button>
        {site.bookingUrl ? (
          <a href={site.bookingUrl} className="text-sm font-medium text-accent hover:text-accent-600">
            Or book a consultation
          </a>
        ) : null}
      </div>
      {status === "sent" ? (
        <p className="mt-4 rounded-md bg-navy-800 px-3 py-3 text-sm leading-6 text-white" role="status">
          Thank you. We have received your inquiry and will reply by email.
        </p>
      ) : null}
      {status === "error" ? (
        <div className="mt-4">
          <SendError message={message} />
        </div>
      ) : null}
    </form>
  );
}
