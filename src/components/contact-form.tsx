"use client";

import { startTransition, useActionState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

type State = { status: "idle" | "success" | "error"; message?: string };

async function submit(_prev: State, formData: FormData): Promise<State> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData.entries())),
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) return { status: "error", message: data.error ?? "Something went wrong. Please try again." };
    // GA4 lead event, only after the server confirmed delivery.
    (window as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead", {
      form: "contact",
      service: formData.get("service") || "not set",
      heard_about: formData.get("heard") || "not set",
    });
    return { status: "success" };
  } catch {
    return { status: "error", message: "Network error. Please try again." };
  }
}

const inputCls =
  "mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-ink shadow-sm placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 focus:outline-none";
const labelCls = "block text-sm font-medium text-slate-800";

export function ContactForm({ serviceOptions }: { serviceOptions: string[] }) {
  const [state, action, pending] = useActionState(submit, { status: "idle" });

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center rounded-3xl border border-emerald-200 bg-emerald-50 p-10 text-center" role="status">
        <CheckCircle2 className="h-12 w-12 text-emerald-600" />
        <h2 className="mt-5 text-2xl font-semibold">Thanks, we&apos;ve got it.</h2>
        <p className="mt-3 max-w-md leading-7 text-slate-600">
          A solutions specialist will review your goals and reply within one business day with next steps.
        </p>
      </div>
    );
  }

  return (
    <form
      // Not `action={action}`: React resets an action form after every submit, which wiped the visitor's
      // input whenever the server returned an error. onSubmit + startTransition keeps it.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      className="space-y-5"
      noValidate={false}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>
            Full name *
          </label>
          <input id="name" name="name" required autoComplete="name" className={inputCls} placeholder="Jane Smith" />
        </div>
        <div>
          <label htmlFor="company" className={labelCls}>
            Company *
          </label>
          <input id="company" name="company" required autoComplete="organization" className={inputCls} placeholder="Acme Insurance" />
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>
            Work email *
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputCls} placeholder="jane@company.com" />
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>
            Phone
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputCls} placeholder="(555) 555-5555" />
        </div>
        <div>
          <label htmlFor="service" className={labelCls}>
            Service of interest
          </label>
          <select id="service" name="service" className={inputCls} defaultValue="">
            <option value="">Not sure yet</option>
            {serviceOptions.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="volume" className={labelCls}>
            Estimated volume
          </label>
          <select id="volume" name="volume" className={inputCls} defaultValue="">
            <option value="">Select one</option>
            <option>1–5 agents</option>
            <option>6–20 agents</option>
            <option>21–50 agents</option>
            <option>50+ agents</option>
            <option>Pay-per-result only</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="heard" className={labelCls}>
            How did you hear about us?
          </label>
          <select id="heard" name="heard" className={inputCls} defaultValue="">
            <option value="">Select one</option>
            <option>Google search</option>
            <option>Bing search</option>
            <option>ChatGPT or another AI assistant</option>
            <option>LinkedIn</option>
            <option>Referral</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className={labelCls}>
          Tell us about your goals *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={inputCls}
          placeholder="What do you sell, who do you sell to, and what would success look like in 90 days?"
        />
      </div>
      {/* Honeypot field for bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state.status === "error" && (
        <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-7 font-semibold text-white shadow-[0_8px_24px_-8px_rgb(36_71_240/0.6)] transition-colors hover:bg-brand-700 disabled:opacity-70"
      >
        {pending && <Loader2 className="h-4 w-4 animate-spin" />}
        {pending ? "Sending…" : "Get my free quote"}
      </button>
      <p className="text-center text-xs leading-5 text-slate-500">
        By submitting, you agree to be contacted about your inquiry. We never sell your information. See our{" "}
        <a href="/privacy-policy" className="underline">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
