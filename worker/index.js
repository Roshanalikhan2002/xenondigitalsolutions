// Cloudflare Worker: handles the contact form and the chat box, and serves videos in parts. Every other request is served from the static build in ./out. The http to https redirect is done by Cloudflare ("Always Use HTTPS").

const json = (body, status = 200) => Response.json(body, { status });

// Longest value accepted for each form field.
const limits = { fullName: 120, email: 200, company: 160, phone: 40, service: 80, budget: 40, description: 5000 };
const MAX_BODY = 20000;
// A person cannot fill in the form faster than this; a script can.
const MIN_FILL_MS = 3000;
const WEBHOOK_TIMEOUT_MS = 20000;

const NOT_SENT = "Your message could not be sent.";

async function contact(request, env) {
  // Browsers send Origin on POST; refuse submissions made from other websites.
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) return json({ error: "Request not allowed." }, 403);

  if (!request.headers.get("Content-Type")?.startsWith("application/json")) {
    return json({ error: "Invalid request body." }, 415);
  }

  // Limits how often one visitor can send. The binding is set in wrangler.jsonc.
  if (env.CONTACT_LIMITER) {
    const key = request.headers.get("CF-Connecting-IP") ?? "unknown";
    const { success } = await env.CONTACT_LIMITER.limit({ key });
    if (!success) return json({ error: "Too many attempts. Please wait a minute and try again." }, 429);
  }

  let body;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return json({ error: "The message is too long." }, 413);
    body = JSON.parse(text);
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  // Honeypot field: only bots fill it in. Never answer "ok" for something that was not delivered.
  if (body?.website) return json({ error: NOT_SENT }, 400);
  if (!(body?.elapsed >= MIN_FILL_MS)) return json({ error: "That was very fast. Please wait a moment and send again." }, 400);

  const fields = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = body?.[key] ?? "";
    if (typeof value !== "string" || value.length > max) return json({ error: "A field is invalid or too long." }, 400);
    fields[key] = value.trim();
  }

  // The chat box asks for less than the contact page form.
  const source = body?.source === "chat" ? "Website chat" : "Contact form";
  if (source === "Website chat") {
    fields.company ||= "Not given";
    fields.service ||= "Website chat";
  }

  if (!fields.fullName || !fields.email || !fields.company || !fields.service || !fields.description) {
    return json({ error: "Missing required fields." }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) return json({ error: "Enter a valid email address." }, 400);

  if (!env.CONTACT_WEBHOOK_URL || !env.CONTACT_WEBHOOK_SECRET) {
    console.error("Contact form: CONTACT_WEBHOOK_URL or CONTACT_WEBHOOK_SECRET is not set.");
    return json({ error: NOT_SENT }, 503);
  }

  try {
    const response = await fetch(env.CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...fields, source, secret: env.CONTACT_WEBHOOK_SECRET }),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });
    // Apps Script answers 200 even when it fails, so only an explicit "ok": true counts.
    const result = await response.json();
    if (response.ok && result?.ok === true) return json({ ok: true });
    console.error("Contact form: the webhook refused the inquiry.", response.status, result?.error);
  } catch (error) {
    console.error("Contact form: the webhook could not be reached or did not answer with JSON.", error.message);
  }
  return json({ error: NOT_SENT }, 502);
}

// Static assets always send the whole file. Safari will not play a video, and no browser can
// skip ahead reliably, unless the server can also send just the requested part.
async function video(request, env) {
  const response = await env.ASSETS.fetch(request);
  if (response.status !== 200 || request.method !== "GET") return response;

  const headers = new Headers(response.headers);
  headers.set("Accept-Ranges", "bytes");

  const match = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") ?? "");
  if (!match || (!match[1] && !match[2])) return new Response(response.body, { headers });

  const file = await response.arrayBuffer();
  const size = file.byteLength;
  // "bytes=-500" means the last 500 bytes.
  const start = match[1] ? Number(match[1]) : Math.max(size - Number(match[2]), 0);
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;

  if (start > end || start >= size) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }

  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(file.slice(start, end + 1), { status: 206, headers });
}

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      return request.method === "POST" ? contact(request, env) : json({ error: "Method not allowed." }, 405);
    }
    if (url.pathname.startsWith("/videos/") && url.pathname.endsWith(".mp4")) return video(request, env);
    return env.ASSETS.fetch(request);
  },
};

export default worker;
