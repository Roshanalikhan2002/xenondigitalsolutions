import { NextResponse } from "next/server";

type Payload = {
  fullName?: string;
  email?: string;
  company?: string;
  phone?: string;
  service?: string;
  budget?: string;
  description?: string;
  website?: string;
};

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (body.website) {
    return NextResponse.json({ ok: true, demo: true });
  }

  if (!body.fullName || !body.email || !body.company || !body.service || !body.description) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (!endpoint) {
    return NextResponse.json({
      ok: true,
      demo: true,
    });
  }

  const response = await fetch(endpoint, {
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

  if (!response.ok) {
    return NextResponse.json({ error: "The inquiry could not be delivered." }, { status: 502 });
  }

  return NextResponse.json({ ok: true, demo: false });
}
