import { NextResponse } from "next/server";
import { ATTRIBUTION_FIELDS, sanitizeAttribution } from "@/lib/attribution";

/**
 * Lead capture endpoint for the contact form.
 *
 * Delivery (configure in Vercel → Project → Settings → Environment Variables):
 *  - CONTACT_WEBHOOK_URL: any webhook (Zapier, Make, Slack incoming webhook, CRM) receives the lead as JSON.
 *  - RESEND_API_KEY + CONTACT_TO_EMAIL (+ optional CONTACT_FROM_EMAIL): emails the lead via Resend.
 *  - Formspree (CONTACT_FORMSPREE_URL, default the owner's Callbrisk form): always on; emails the owner.
 * If neither is configured, the lead is logged to the server logs; production fails closed (503).
 *
 * Two request types:
 *  - JSON from the form's script: answers JSON.
 *  - A plain form post (browser without JavaScript): answers a small HTML page with the same outcome
 *    and status code, so a buyer is never told a request was sent when it was not.
 */

const MAX = { name: 120, company: 160, email: 200, phone: 40, service: 120, volume: 60, calls: 60, heard: 80, message: 5000 };
type Field = keyof typeof MAX;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

type Outcome = { ok: boolean; status: number; error?: string };

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

function htmlPage({ ok, status, error }: Outcome) {
  const title = ok ? "Thanks, we've got it" : "Your request was not sent";
  const body = ok
    ? "<p>Your request reached Callbrisk. We will review your goals and reply with next steps.</p>"
    : `<p>${esc(error ?? "Something went wrong.")}</p><p>Your details were not delivered. Go back, check the form and send it again.</p>`;
  const html = `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)} | Callbrisk</title><style>body{font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1.25rem;line-height:1.6;color:#101010}a{color:#1d4ed8}</style></head><body><h1>${esc(title)}</h1>${body}<p><a href="/contact">Back to the contact form</a> · <a href="/">Callbrisk home</a></p></body></html>`;
  return new NextResponse(html, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

async function readBody(request: Request): Promise<{ body: Record<string, unknown> | null; mode: "js" | "no-js" }> {
  const type = request.headers.get("content-type") ?? "";
  if (type.includes("application/x-www-form-urlencoded") || type.includes("multipart/form-data")) {
    try {
      const form = await request.formData();
      const body: Record<string, unknown> = {};
      for (const [k, v] of form.entries()) if (typeof v === "string") body[k] = v;
      // No script ran, so the only page signal is the same-origin Referer (the page the form was on).
      const referer = request.headers.get("referer");
      if (referer) {
        try {
          const ref = new URL(referer);
          if (ref.host === new URL(request.url).host) body.page = ref.pathname;
        } catch {
          /* ignore */
        }
      }
      return { body, mode: "no-js" };
    } catch {
      return { body: null, mode: "no-js" };
    }
  }
  try {
    return { body: (await request.json()) as Record<string, unknown>, mode: "js" };
  } catch {
    return { body: null, mode: "js" };
  }
}

async function handle(body: Record<string, unknown> | null, mode: "js" | "no-js"): Promise<Outcome> {
  if (!body) return { ok: false, status: 400, error: "Invalid request." };

  // Honeypot: real users never fill this hidden field.
  if (typeof body.website === "string" && body.website.trim() !== "") return { ok: true, status: 200 };

  const lead = Object.fromEntries(
    (Object.keys(MAX) as Field[]).map((k) => [k, clean(body[k], MAX[k])]),
  ) as Record<Field, string>;

  if (!lead.name || !lead.company || !lead.message) {
    return { ok: false, status: 422, error: "Please fill in your name, company and goals." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) {
    return { ok: false, status: 422, error: "Please enter a valid email address." };
  }

  const attribution = sanitizeAttribution(body);
  const payload = {
    ...lead,
    ...Object.fromEntries(ATTRIBUTION_FIELDS.map((k) => [k, attribution[k] ?? ""])),
    form_mode: mode,
    revision: (process.env.VERCEL_GIT_COMMIT_SHA ?? "").slice(0, 7),
    source: "website-contact-form",
    receivedAt: new Date().toISOString(),
  };
  const deliveries: Promise<Response>[] = [];

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    deliveries.push(
      fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }),
    );
  }

  // Formspree (owner's account, project CALLBRISK, form "leads"): always on, so a lead is delivered even when no
  // webhook or Resend key is configured. Added 2026-12-15 after the form failed closed in production for lack of
  // RESEND_API_KEY. The endpoint is public by design (it is what an HTML form's action attribute would carry).
  const formspree = process.env.CONTACT_FORMSPREE_URL ?? "https://formspree.io/f/mbgyyqno";
  if (formspree) {
    deliveries.push(
      fetch(formspree, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          _replyto: lead.email,
          _subject: `Callbrisk quote request: ${lead.company}`,
        }),
        signal: AbortSignal.timeout(10_000),
      }),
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
      return { ok: false, status: 503, error: "Our form is temporarily unavailable. Please try again later today." };
    }
    return { ok: true, status: 200 };
  }

  const results = await Promise.allSettled(deliveries);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!delivered) {
    console.error("[contact] Lead delivery failed:", JSON.stringify(payload));
    return { ok: false, status: 502, error: "We couldn't send your request. Please try again shortly." };
  }
  return { ok: true, status: 200 };
}

export async function POST(request: Request) {
  const { body, mode } = await readBody(request);
  const outcome = await handle(body, mode);
  if (mode === "no-js") return htmlPage(outcome);
  return NextResponse.json(outcome.ok ? { ok: true } : { ok: false, error: outcome.error }, { status: outcome.status });
}
