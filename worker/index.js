// Cloudflare Worker for the contact form. Every other request is served from the static build in ./out.

const json = (body, status = 200) => Response.json(body, { status });

async function contact(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  // Honeypot field: only bots fill it in.
  if (body?.website) return json({ ok: true, demo: true });

  if (!body?.fullName || !body.email || !body.company || !body.service || !body.description) {
    return json({ error: "Missing required fields." }, 400);
  }

  if (!env.CONTACT_WEBHOOK_URL) return json({ ok: true, demo: true });

  const response = await fetch(env.CONTACT_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: body.fullName,
      email: body.email,
      company: body.company,
      phone: body.phone ?? "",
      service: body.service,
      budget: body.budget ?? "",
      description: body.description,
    }),
  });

  if (!response.ok) return json({ error: "The inquiry could not be delivered." }, 502);

  return json({ ok: true, demo: false });
}

const worker = {
  async fetch(request, env) {
    if (new URL(request.url).pathname === "/api/contact") {
      return request.method === "POST" ? contact(request, env) : json({ error: "Method not allowed." }, 405);
    }
    return env.ASSETS.fetch(request);
  },
};

export default worker;
