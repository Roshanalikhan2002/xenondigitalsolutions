// Cloudflare Worker: forces https and handles the contact form. Everything else comes from the static build in ./out.

const json = (body, status = 200) => Response.json(body, { status });

// Longest value accepted for each form field.
const limits = { fullName: 120, email: 200, company: 160, phone: 40, service: 80, budget: 40, description: 5000 };
const MAX_BODY = 20000;

async function contact(request, env) {
  // Browsers send Origin on POST; refuse submissions made from other websites.
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) return json({ error: "Request not allowed." }, 403);

  if (!request.headers.get("Content-Type")?.startsWith("application/json")) {
    return json({ error: "Invalid request body." }, 415);
  }

  let body;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return json({ error: "The message is too long." }, 413);
    body = JSON.parse(text);
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  // Honeypot field: only bots fill it in.
  if (body?.website) return json({ ok: true, demo: true });

  const fields = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = body?.[key] ?? "";
    if (typeof value !== "string" || value.length > max) return json({ error: "A field is invalid or too long." }, 400);
    fields[key] = value.trim();
  }

  // The chat box asks for less than the contact page form.
  if (body?.source === "chat") {
    fields.company ||= "Not given";
    fields.service ||= "Website chat";
  }

  if (!fields.fullName || !fields.email || !fields.company || !fields.service || !fields.description) {
    return json({ error: "Missing required fields." }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) return json({ error: "Enter a valid email address." }, 400);

  if (!env.CONTACT_WEBHOOK_URL) return json({ ok: true, demo: true });

  const failed = () => json({ error: "The inquiry could not be delivered." }, 502);
  try {
    const response = await fetch(env.CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });
    if (!response.ok) return failed();
  } catch {
    return failed();
  }

  return json({ ok: true, demo: false });
}

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Plain http shows "Not secure" in the browser, so send every such visit to https.
    if (url.protocol === "http:" && url.hostname !== "localhost" && url.hostname !== "127.0.0.1") {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === "/api/contact") {
      return request.method === "POST" ? contact(request, env) : json({ error: "Method not allowed." }, 405);
    }
    return env.ASSETS.fetch(request);
  },
};

export default worker;
