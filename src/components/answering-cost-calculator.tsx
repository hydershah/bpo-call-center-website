"use client";

import { useId, useState } from "react";
import {
  CALLBRISK_RATES,
  answeringPlans,
  handleTimeHours,
  perMinuteBill,
  presetTerms,
  usd,
  type AnsweringPlan,
  type CostInputs,
} from "@/data/answering-plans";

const inputCls =
  "mt-2 block w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-[15px] text-ink focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 focus:outline-none";
const labelCls = "block text-sm font-medium text-slate-800";
const hintCls = "mt-1.5 block text-xs leading-5 text-slate-600";

const increments = [
  { value: 1, label: "Per second" },
  { value: 6, label: "6 seconds" },
  { value: 30, label: "30 seconds" },
  { value: 60, label: "Full minute" },
];

const providers = Array.from(new Set(answeringPlans.map((p) => p.provider)));
// Empty, invalid and negative entries count as 0.
const num = (s: string) => {
  const n = Number.parseFloat(s);
  return Number.isFinite(n) ? Math.max(0, n) : 0;
};
// Upper limits for the calculator's inputs; an entry above one is used at the limit and the visitor is told.
const LIMITS = { calls: 100000, avgMinutes: 120, afterCall: 60, spamPct: 100, spamSeconds: 3600 };
const fmtMin = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 1 });
const fmtHours = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 2 });

function NumberField({
  id,
  label,
  hint,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  suffix,
}: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className={`${inputCls} ${suffix ? "pr-20" : ""}`}
        />
        {suffix && (
          <span className="pointer-events-none absolute top-1/2 right-4 mt-1 -translate-y-1/2 text-sm text-slate-500" aria-hidden="true">
            {suffix}
          </span>
        )}
      </div>
      {hint && (
        <span id={`${id}-hint`} className={hintCls}>
          {hint}
        </span>
      )}
    </div>
  );
}

export function AnsweringCostCalculator() {
  const uid = useId();
  const f = (name: string) => `${uid}-${name}`;

  // Your calls
  const [calls, setCalls] = useState("200");
  const [avgMinutes, setAvgMinutes] = useState("2.2");
  const [spamPct, setSpamPct] = useState("10");
  const [spamSeconds, setSpamSeconds] = useState("30");
  const [afterCall, setAfterCall] = useState("1");

  // The per-minute plan
  const [presetId, setPresetId] = useState("mp-250");
  const initial = answeringPlans.find((p) => p.id === "mp-250") as AnsweringPlan;
  const [monthly, setMonthly] = useState(String(initial.monthly));
  const [included, setIncluded] = useState(String(initial.included));
  const [overage, setOverage] = useState(String(initial.overage));
  const [incrementSec, setIncrementSec] = useState(initial.incrementSec ?? 60);
  const [billsAfterCall, setBillsAfterCall] = useState(true);
  const [afterCallCap, setAfterCallCap] = useState<number | null>(180);
  const [billsSpam, setBillsSpam] = useState(true);

  const preset = answeringPlans.find((p) => p.id === presetId);

  const choosePreset = (id: string) => {
    setPresetId(id);
    const p = answeringPlans.find((x) => x.id === id);
    if (!p) {
      setAfterCallCap(null);
      return;
    }
    setMonthly(String(p.monthly));
    setIncluded(String(p.included));
    setOverage(String(p.overage));
    if (p.incrementSec) setIncrementSec(p.incrementSec);
    if (p.afterCall === "not-billed") {
      setBillsAfterCall(false);
      setAfterCallCap(null);
    } else if (p.afterCall === "billed-up-to-180s") {
      setBillsAfterCall(true);
      setAfterCallCap(180);
    } else {
      setAfterCallCap(null);
    }
    if (p.spam === "billed") setBillsSpam(true);
  };
  // Editing any plan term by hand turns the preset into a custom plan.
  const custom = (setter: (v: string) => void) => (v: string) => {
    setter(v);
    setPresetId("custom");
    setAfterCallCap(null);
  };

  const inputs: CostInputs = {
    calls: Math.min(LIMITS.calls, num(calls)),
    avgMinutes: Math.min(LIMITS.avgMinutes, num(avgMinutes)),
    spamPct: Math.min(LIMITS.spamPct, num(spamPct)),
    spamSeconds: Math.min(LIMITS.spamSeconds, num(spamSeconds)),
    afterCallMinutes: Math.min(LIMITS.afterCall, num(afterCall)),
  };
  const capped = [
    num(calls) > LIMITS.calls && "calls at 100,000 a month",
    num(avgMinutes) > LIMITS.avgMinutes && "average call length at 120 minutes",
    num(afterCall) > LIMITS.afterCall && "after-call time at 60 minutes",
    num(spamPct) > LIMITS.spamPct && "spam share at 100%",
    num(spamSeconds) > LIMITS.spamSeconds && "spam call length at 3,600 seconds",
  ].filter(Boolean) as string[];

  const bill = perMinuteBill(inputs, {
    monthly: num(monthly),
    included: num(included),
    overage: num(overage),
    incrementSec,
    afterCallCapSec: billsAfterCall ? afterCallCap : 0,
    billsSpam,
  });
  const talkOnly = handleTimeHours(inputs, false);
  const withAfterCall = handleTimeHours(inputs, true);
  const showAfterCall = inputs.afterCallMinutes > 0;

  // Cheapest published plan per provider at these numbers; unstated rules use the visitor's own choices.
  const comparison = providers
      .map((provider) => {
        const rows = answeringPlans
          .filter((p) => p.provider === provider)
          .map((p) => ({ p, total: perMinuteBill(inputs, presetTerms(p, { incrementSec, billsAfterCall, billsSpam })).total }));
        rows.sort((a, b) => a.total - b.total);
        const best = rows[0];
        const worst = rows[rows.length - 1];
        const isRange = provider === "AnswerFirst";
        const p = best.p;
        const rules = [
          p.incrementSec ? `${p.incrementSec === 1 ? "per second" : `${p.incrementSec} s`} (published)` : `your ${incrementSec === 1 ? "per-second" : `${incrementSec} s`} rounding (not stated)`,
          p.afterCall === "not-billed"
            ? "wrap-up not billed (published)"
            : p.afterCall === "billed-up-to-180s"
              ? "up to 180 s wrap-up (published)"
              : `wrap-up ${billsAfterCall ? "billed" : "not billed"} (your choice; not stated)`,
          p.spam === "billed" ? "spam counts (published)" : `spam ${billsSpam ? "billed" : "not billed"} (your choice; not stated)`,
        ].join("; ");
        return {
          provider,
          plan: isRange ? "Pay as you go, $1.60–$1.95 a minute" : p.plan,
          total: isRange && worst.total > best.total ? `${usd(best.total)}–${usd(worst.total)}` : usd(best.total),
          sortKey: best.total,
          rules,
        };
      })
    .sort((a, b) => a.sortKey - b.sortKey);

  const roundingExtra = Math.max(0, bill.billedMinutes - bill.talkMinutes);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <form onSubmit={(e) => e.preventDefault()} aria-describedby={f("privacy")}>
        <fieldset>
          <legend className="text-xl font-semibold text-ink">1. Your calls in a month</legend>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <NumberField id={f("calls")} label="Calls answered per month" hint="All answered calls, spam included." value={calls} onChange={setCalls} max={100000} />
            <NumberField
              id={f("avg")}
              label="Average minutes per real call"
              hint="Talk time from your phone bill or call log, e.g. 2.5 for 2 min 30 s."
              value={avgMinutes}
              onChange={setAvgMinutes}
              step={0.1}
              max={120}
              suffix="min"
            />
            <NumberField
              id={f("acw")}
              label="After-call minutes per call (optional)"
              hint="Time an agent spends writing up the message after the caller hangs up."
              value={afterCall}
              onChange={setAfterCall}
              step={0.1}
              max={60}
              suffix="min"
            />
            <NumberField id={f("spam")} label="Share of spam and wrong numbers" hint="Robocalls, sales calls, misdials." value={spamPct} onChange={setSpamPct} max={100} suffix="%" />
            <NumberField
              id={f("spamsec")}
              label="Length of a spam or wrong-number call"
              hint="Seconds an agent spends before the caller is gone."
              value={spamSeconds}
              onChange={setSpamSeconds}
              max={3600}
              suffix="sec"
            />
            <div>
              <label htmlFor={f("inc")} className={labelCls}>
                Billing increment
              </label>
              <select
                id={f("inc")}
                value={incrementSec}
                onChange={(e) => {
                  setIncrementSec(Number(e.target.value));
                  // A published plan's own increment no longer applies once it is changed by hand.
                  if (preset?.incrementSec) {
                    setPresetId("custom");
                    setAfterCallCap(null);
                  }
                }}
                aria-describedby={`${f("inc")}-hint`}
                className={inputCls}
              >
                {increments.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <span id={`${f("inc")}-hint`} className={hintCls}>
                Each call is rounded up to this step.{preset?.incrementSec ? " Set by the plan you picked." : ""}
              </span>
            </div>
          </div>
        </fieldset>

        <fieldset className="mt-10 border-t border-slate-200 pt-8">
          <legend className="text-xl font-semibold text-ink">2. The per-minute plan you are comparing</legend>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-4">
              <label htmlFor={f("preset")} className={labelCls}>
                Start from a published plan
              </label>
              <select id={f("preset")} value={presetId} onChange={(e) => choosePreset(e.target.value)} aria-describedby={`${f("preset")}-hint`} className={inputCls}>
                <option value="custom">Custom plan (enter your own terms)</option>
                {providers.map((prov) => (
                  <optgroup key={prov} label={prov}>
                    {answeringPlans
                      .filter((p) => p.provider === prov)
                      .map((p) => (
                        <option key={p.id} value={p.id}>
                          {prov}: {p.plan} ({usd(p.monthly)} a month, {p.included} min, then {usd(p.overage)}/min)
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
              <span id={`${f("preset")}-hint`} className={hintCls}>
                {preset ? `${preset.note}. ` : "Your own terms. "}Prices from each provider&apos;s pricing page, read 27 December 2026.
              </span>
            </div>
            <NumberField id={f("monthly")} label="Monthly fee" value={monthly} onChange={custom(setMonthly)} step={0.01} suffix="USD" />
            <NumberField id={f("included")} label="Included minutes" value={included} onChange={custom(setIncluded)} suffix="min" />
            <NumberField id={f("overage")} label="Overage per extra minute" value={overage} onChange={custom(setOverage)} step={0.01} suffix="USD" />
            <div className="space-y-3 pt-1 sm:col-span-2 lg:col-span-1">
              <div className="flex min-h-11 items-start gap-3">
                <input
                  id={f("billacw")}
                  type="checkbox"
                  checked={billsAfterCall}
                  onChange={(e) => {
                    setBillsAfterCall(e.target.checked);
                    if (preset?.afterCall !== "billed-up-to-180s") setAfterCallCap(null);
                  }}
                  className="mt-1 h-5 w-5 flex-none accent-brand-600"
                />
                <label htmlFor={f("billacw")} className="text-sm text-slate-800">
                  Plan bills after-call time{afterCallCap ? ` (up to ${afterCallCap} s a call)` : ""}
                </label>
              </div>
              <div className="flex min-h-11 items-start gap-3">
                <input
                  id={f("billspam")}
                  type="checkbox"
                  checked={billsSpam}
                  onChange={(e) => setBillsSpam(e.target.checked)}
                  className="mt-1 h-5 w-5 flex-none accent-brand-600"
                />
                <label htmlFor={f("billspam")} className="text-sm text-slate-800">
                  Plan bills spam and wrong-number calls
                </label>
              </div>
            </div>
          </div>
        </fieldset>
        <p id={f("privacy")} className="mt-6 text-xs text-slate-600">
          Free to use. The sums run on this page, on your device, and what you enter is not sent to Callbrisk.
        </p>
      </form>

      <div className="mt-10 border-t border-slate-200 pt-8">
        {capped.length > 0 && (
          <p role="status" className="mb-6 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
            Above the calculator&apos;s limits, so these figures use {capped.join(", ")}.
          </p>
        )}
        <h3 className="text-xl font-semibold text-ink">Per-minute plan: your monthly bill</h3>
        <p className="mt-4 text-4xl font-semibold text-ink" aria-live="polite" aria-atomic="true">
          {usd(bill.total)}
        </p>
        <dl className="mt-5 grid gap-x-8 gap-y-2 text-[15px] sm:grid-cols-2">
          <div className="flex justify-between gap-4 border-b border-slate-100 py-1.5">
            <dt className="text-slate-600">Real calls / spam and wrong numbers</dt>
            <dd className="font-medium text-ink">
              {bill.realCalls.toLocaleString("en-US")} / {bill.spamCalls.toLocaleString("en-US")}
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-slate-100 py-1.5">
            <dt className="text-slate-600">Billed seconds per real call</dt>
            <dd className="font-medium text-ink">{bill.realBilledSec.toLocaleString("en-US")} s</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-slate-100 py-1.5">
            <dt className="text-slate-600">Talk minutes</dt>
            <dd className="font-medium text-ink">{fmtMin(bill.talkMinutes)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-slate-100 py-1.5">
            <dt className="text-slate-600">Billed minutes</dt>
            <dd className="font-medium text-ink">{fmtMin(bill.billedMinutes)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-slate-100 py-1.5">
            <dt className="text-slate-600">Added by rounding, wrap-up and spam</dt>
            <dd className="font-medium text-ink">{fmtMin(roundingExtra)} min</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-slate-100 py-1.5">
            <dt className="text-slate-600">Minutes over the allowance</dt>
            <dd className="font-medium text-ink">{fmtMin(bill.overageMinutes)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Arithmetic: {usd(num(monthly))} monthly fee + {fmtMin(bill.overageMinutes)} minutes over the allowance × {usd(num(overage))} = {usd(bill.total)}. Before
          taxes, setup fees, patching and add-ons.
        </p>

        <h3 className="mt-10 text-xl font-semibold text-ink">Callbrisk: handle time per agent hour</h3>
        <p className="mt-3 text-[15px] leading-7 text-slate-700">
          {talkOnly.realCalls.toLocaleString("en-US")} real calls × {fmtMin(inputs.avgMinutes)} minutes = {fmtMin(talkOnly.minutes)} minutes, or{" "}
          {fmtHours(talkOnly.hours)} agent hours. Spam and wrong-number calls are not billed.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-[15px]">
            <caption className="sr-only">Callbrisk handle time at the published hourly ranges</caption>
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Delivery model
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Published range
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Talk time only ({fmtHours(talkOnly.hours)} h)
                </th>
                {showAfterCall && (
                  <th scope="col" className="px-4 py-3 font-semibold text-ink">
                    If after-call work counts ({fmtHours(withAfterCall.hours)} h)
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {CALLBRISK_RATES.map((r) => (
                <tr key={r.model} className="border-t border-slate-200">
                  <th scope="row" className="px-4 py-3 font-medium text-ink">
                    {r.model}
                  </th>
                  <td className="px-4 py-3 whitespace-nowrap">
                    ${r.min}–${r.max} an hour
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {usd(talkOnly.hours * r.min)}–{usd(talkOnly.hours * r.max)}
                  </td>
                  {showAfterCall && (
                    <td className="px-4 py-3 whitespace-nowrap">
                      {usd(withAfterCall.hours * r.min)}–{usd(withAfterCall.hours * r.max)}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Ranges, not a quote, and before any minimum. Your written proposal sets the rate, any monthly minimum and how handle time is measured, including whether
          after-call work counts. No rounding is applied here because Callbrisk does not publish one.
        </p>

        <h3 className="mt-10 text-xl font-semibold text-ink">Every provider&apos;s cheapest published plan at your numbers</h3>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-[15px]">
            <caption className="sr-only">Cheapest published per-minute plan for each provider at the numbers entered</caption>
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Provider
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Cheapest plan for you
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Month
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Counting rules used
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((c) => (
                <tr key={c.provider} className="border-t border-slate-200 align-top">
                  <th scope="row" className="px-4 py-3 font-medium text-ink">
                    {c.provider}
                  </th>
                  <td className="px-4 py-3">{c.plan}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{c.total}</td>
                  <td className="min-w-[16rem] px-4 py-3 text-sm text-slate-600">{c.rules}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Where a pricing page does not state a rule, the row uses the increment and boxes you set above. Treat those rows as a question to ask the provider.
        </p>
      </div>
    </div>
  );
}
