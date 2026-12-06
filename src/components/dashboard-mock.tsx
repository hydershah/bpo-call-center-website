import { PhoneCall, CalendarCheck, ShieldCheck, Sparkles } from "lucide-react";

/**
 * Decorative product-style visual for the hero. Purely illustrative (aria-hidden):
 * it shows the kind of reporting clients get, not real performance data.
 */
export function DashboardMock() {
  const bars = [38, 52, 45, 63, 58, 72, 80, 69, 86, 78, 92, 88];
  return (
    <div className="relative mx-auto w-full max-w-lg" aria-hidden="true">
      <div className="absolute -inset-6 rounded-[36px] bg-gradient-to-tr from-brand-500/25 via-brand-300/10 to-transparent blur-2xl" />
      <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_40px_80px_-32px_rgb(15_23_42/0.35)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Campaign</p>
            <p className="font-semibold text-ink">Outbound · Appointment Setting</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Sample view
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "Dials", value: "Logged" },
            { label: "Contacts", value: "Tracked" },
            { label: "Booked", value: "Synced" },
          ].map((k) => (
            <div key={k.label} className="rounded-xl bg-slate-50 p-3">
              <p className="text-[11px] font-medium text-slate-500">{k.label}</p>
              <p className="mt-1 text-sm font-semibold text-ink">{k.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-slate-100 p-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Qualified conversations</span>
            <span>Illustrative data</span>
          </div>
          <div className="mt-4 flex h-28 items-end gap-1.5">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md bg-gradient-to-t from-brand-600 to-brand-400"
                style={{ height: `${h}%`, opacity: 0.55 + i * 0.04 }}
              />
            ))}
          </div>
        </div>

        <ul className="mt-4 space-y-2.5">
          {[
            { icon: PhoneCall, text: "Warm transfer → licensed agent", tag: "Transferred" },
            { icon: CalendarCheck, text: "Demo booked for Thu 2:30 PM", tag: "Appointment" },
            { icon: ShieldCheck, text: "Consent capture step (sample)", tag: "Consent" },
          ].map((row) => (
            <li key={row.text} className="flex items-center justify-between rounded-xl border border-slate-100 px-3.5 py-2.5">
              <span className="flex items-center gap-2.5 text-sm text-slate-700">
                <row.icon className="h-4 w-4 text-brand-600" />
                {row.text}
              </span>
              <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-700">{row.tag}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="absolute -bottom-6 -left-6 hidden items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl sm:flex">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-white">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs text-slate-500">AI quality assurance</p>
          <p className="text-sm font-semibold text-ink">Optional per program</p>
        </div>
      </div>
    </div>
  );
}
