import { NextResponse } from "next/server";

/**
 * Lead capture endpoint for the contact form.
 *
 * Delivery (configure in Vercel → Project → Settings → Environment Variables):
 *  - CONTACT_WEBHOOK_URL: any webhook (Zapier, Make, Slack incoming webhook, CRM) receives the lead as JSON.
 *  - RESEND_API_KEY + CONTACT_TO_EMAIL (+ optional CONTACT_FROM_EMAIL): emails the lead via Resend.
 * If neither is configured, the lead is logged to the server logs so nothing is silently lost.
 */

const MAX = { name: 120, company: 160, email: 200, phone: 40, service: 120, volume: 60, heard: 80, message: 5000 };
type Field = keyof typeof MAX;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const lead = Object.fromEntries(
    (Object.keys(MAX) as Field[]).map((k) => [k, clean(body[k], MAX[k])]),
  ) as Record<Field, string>;

  if (!lead.name || !lead.company || !lead.message) {
    return NextResponse.json({ ok: false, error: "Please fill in your name, company and goals." }, { status: 422 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 422 });
  }

  const payload = { ...lead, source: "website-contact-form", receivedAt: new Date().toISOString() };
  const deliveries: Promise<Response>[] = [];

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    deliveries.push(
      fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }),
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (resendKey && to) {
    const text = (Object.entries(payload) as [string, string][]).map(([k, v]) => `${k}: ${v}`).join("\n");
    deliveries.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL ?? "Website <onboarding@resend.dev>",
          to: [to],
          reply_to: lead.email,
          subject: `New quote request: ${lead.company}`,
          text,
        }),
      }),
    );
  }

  if (deliveries.length === 0) {
    console.error("[contact] No CONTACT_WEBHOOK_URL or RESEND_API_KEY + CONTACT_TO_EMAIL configured. Lead:", JSON.stringify(payload));
    // Production fails closed: never tell a buyer their request was sent when nothing can deliver it.
    if (process.env.VERCEL_ENV === "production") {
      return NextResponse.json(
        { ok: false, error: "Our form is temporarily unavailable. Please try again later today." },
        { status: 503 },
      );
    }
    return NextResponse.json({ ok: true });
  }

  const results = await Promise.allSettled(deliveries);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!delivered) {
    console.error("[contact] Lead delivery failed:", JSON.stringify(payload));
    return NextResponse.json(
      { ok: false, error: "We couldn't send your request. Please try again shortly." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
