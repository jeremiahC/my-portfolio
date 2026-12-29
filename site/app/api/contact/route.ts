import { NextResponse } from "next/server";
import { validateContact, type ContactInput } from "@/lib/contact";

/**
 * Receives the contact form. Forwards the enquiry as JSON to CONTACT_WEBHOOK_URL
 * (Zapier, Make, Formspree, Slack, etc). With no webhook set it answers 503 so
 * the visitor is told plainly that nothing was sent.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field; pretend success.
  if (typeof body.company === "string" && body.company) {
    return NextResponse.json({ ok: true });
  }

  const str = (v: unknown) => (typeof v === "string" ? v.slice(0, 5000) : "");
  const input: ContactInput = {
    name: str(body.name),
    email: str(body.email),
    need: str(body.need),
    budget: str(body.budget),
    message: str(body.message),
  };

  const errors = validateContact(input);
  if (Object.keys(errors).length) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json({ error: "not_connected" }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...input, source: "portfolio", receivedAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(`Webhook answered ${res.status}`);
  } catch (err) {
    console.error("Contact webhook failed", err);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
