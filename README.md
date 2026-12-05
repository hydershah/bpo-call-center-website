# Call Center Outsourcing Website (Next.js)

SEO-first marketing site for an outsourced call center / BPO offering outbound and inbound calling, lead generation, lead qualification, appointment setting, live transfers, pay-per-call, answering services, customer service, retention, upsell, data annotation and AI contact-center technology.

- **~70 static pages**: 16 services · 5 AI/technology · 29 industries · 3 delivery locations · pricing · how it works · compliance · about · contact · 6 pillar blog guides · legal
- **SEO**: per-page titles/descriptions/canonicals, keyword-mapped H1s, FAQ blocks, JSON-LD (Organization, WebSite, Service, BreadcrumbList, FAQPage, BlogPosting, ItemList), XML sitemap, robots.txt, `llms.txt`, per-page Open Graph images
- **Stack**: Next.js 16 (App Router, Cache Components, fully pre-rendered), React 19, Tailwind CSS v4, TypeScript, lucide-react, marked

See [`docs/SEO-COMPETITOR-RESEARCH.md`](docs/SEO-COMPETITOR-RESEARCH.md) for the competitor and keyword research behind the site structure.

## Quick start

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Rebranding and configuration

| What | Where |
|---|---|
| Brand name, description, phone, email, social links, trust points | `src/lib/site.ts` |
| Colors and typography | `src/app/globals.css` (`--color-brand-*`) |
| Logo | `src/components/logo.tsx` and `src/app/icon.svg` |
| Service, technology, industry, location and blog content | `src/data/*.ts` |
| Pricing page content | `src/app/pricing/page.tsx` |

Page copy is written in a brand-neutral "we" voice, so a rename only needs `site.ts`.

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL, e.g. `https://www.example.com`. Falls back to the Vercel production URL. |
| `CONTACT_WEBHOOK_URL` | Optional. The contact form POSTs each lead as JSON here (Zapier, Make, Slack, CRM). |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Optional. Email each lead via Resend. |

Without either delivery option, leads are written to the server logs (Vercel → Logs).

## Deploy to Vercel

1. Go to https://vercel.com/new and import this GitHub repository (framework preset: Next.js, no build settings needed).
2. Add the environment variables above (at minimum `NEXT_PUBLIC_SITE_URL` once you have a domain).
3. Add your custom domain under Project → Settings → Domains.
4. Submit `https://your-domain/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Before going live: content to verify

The copy avoids fabricated stats, testimonials and certifications, but please confirm these business claims are true for you:

- Trust points in `src/lib/site.ts` (TCPA-aware workflows, onshore/nearshore/offshore teams, pilot programs).
- Compliance and security practices on `/compliance` (DNC scrubbing, recording, encryption, background screening, HIPAA-aligned and PCI-aware handling).
- Delivery locations and typical rate ranges on `/locations/*` and `/pricing`.
- Response-time promise on the contact form ("within one business day").
- Have counsel review the Privacy Policy, Terms and the regulatory statements in industry pages.
