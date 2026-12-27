/**
 * Per-minute answering plans used as presets by /tools/answering-service-cost-calculator.
 * Every row is copied from the provider's own pricing page, read on PLANS_READ_DATE. Specialty Answering Service,
 * AnswerMTI, PATLive and Moneypenny were read directly; AnswerFirst and MAP Communications refuse scripted reads,
 * so their pages were read through a web-reading service the same day. The figures match the dated table in
 * /blog/answering-service-cost (23 Dec 2026); PATLive's 1,000-minute plan (behind its "show larger plans" link) is added.
 * Change a price only after re-reading the page, and move the date.
 */

export const PLANS_READ_DATE = "2026-12-27";

/** Callbrisk's published per-agent-hour ranges (src/app/pricing/page.tsx). Ranges, not a quote. */
export const CALLBRISK_RATES = [
  { model: "Onshore", min: 25, max: 45 },
  { model: "Nearshore", min: 8, max: 18 },
  { model: "Offshore", min: 6, max: 14 },
] as const;

export type AnsweringPlan = {
  id: string;
  provider: string;
  plan: string;
  /** Monthly fee in USD. */
  monthly: number;
  /** Minutes included in the monthly fee. */
  included: number;
  /** Price per minute beyond the included minutes, USD. */
  overage: number;
  /** Billing increment in seconds as published; null when the page does not state it. */
  incrementSec: number | null;
  /** After-call (wrap-up) time: what the page says. */
  afterCall: "not-billed" | "billed-up-to-180s" | "not-stated";
  /** Spam, silent and wrong-number calls: what the page says. */
  spam: "billed" | "not-stated";
  /** Short note shown with the preset. */
  note: string;
  source: string;
};

const SAS = "https://specialtyansweringservice.net/pricing/";
const MTI = "https://www.answermti.com/pricing/";
const MAP = "https://www.mapcommunications.com/pricing/";
const PAT = "https://www.patlive.com/pricing/";
const AF = "https://answerfirst.com/pricing/";
const MP = "https://www.moneypenny.com/us/pricing";

const sas = (plan: string, monthly: number, included: number, overage: number): AnsweringPlan => ({
  id: `sas-${included}`,
  provider: "Specialty Answering Service",
  plan,
  monthly,
  included,
  overage,
  incrementSec: 1,
  afterCall: "not-stated",
  spam: "not-stated",
  note: "Billed by the second; patching $0.10 a minute extra",
  source: SAS,
});

const mti = (plan: string, monthly: number, included: number, overage: number): AnsweringPlan => ({
  id: `mti-${included}`,
  provider: "AnswerMTI",
  plan,
  monthly,
  included,
  overage,
  incrementSec: null,
  afterCall: "not-stated",
  spam: "not-stated",
  note: "Billing increment not stated on the pricing page",
  source: MTI,
});

const map = (plan: string, monthly: number, included: number, overage: number): AnsweringPlan => ({
  id: `map-${included}`,
  provider: "MAP Communications",
  plan,
  monthly,
  included,
  overage,
  incrementSec: null,
  afterCall: "not-stated",
  spam: "not-stated",
  note: "Billing increment not stated on the pricing page",
  source: MAP,
});

const pat = (plan: string, monthly: number, included: number, overage: number): AnsweringPlan => ({
  id: `pat-${included}`,
  provider: "PATLive",
  plan,
  monthly,
  included,
  overage,
  incrementSec: null,
  afterCall: "not-billed",
  spam: "not-stated",
  note: "After-call notes and wrap-up not billed; increment not stated; plus government taxes and fees",
  source: PAT,
});

const mp = (plan: string, monthly: number, included: number, overage: number): AnsweringPlan => ({
  id: `mp-${included}`,
  provider: "Moneypenny",
  plan,
  monthly,
  included,
  overage,
  incrementSec: 30,
  afterCall: "billed-up-to-180s",
  spam: "billed",
  note: "Up to 180 seconds of wrap-up added, then rounded up to the next 30 seconds; spam and silent calls count",
  source: MP,
});

export const answeringPlans: AnsweringPlan[] = [
  sas("Economy", 44, 0, 1.54),
  sas("100 Minute", 159, 100, 1.44),
  sas("220 Minute", 269, 220, 1.44),
  sas("500 Minute", 649, 500, 1.34),
  sas("1,000 Minute", 1199, 1000, 1.29),
  mti("Business", 47, 0, 1.37),
  mti("Growth", 177, 125, 1.3),
  mti("Premium", 296, 225, 1.28),
  map("Pay As You Go", 49, 0, 1.37),
  map("Business", 179, 125, 1.3),
  map("Enterprise", 339, 250, 1.28),
  map("Premium", 649, 500, 1.28),
  pat("Pay as you go", 49, 0, 2.99),
  pat("50 minutes", 99, 50, 2.29),
  pat("100 minutes", 189, 100, 2.09),
  pat("200 minutes", 349, 200, 1.99),
  pat("300 minutes", 479, 300, 1.89),
  pat("500 minutes", 759, 500, 1.79),
  pat("1,000 minutes", 1499, 1000, 1.69),
  {
    id: "af-high",
    provider: "AnswerFirst",
    plan: "Pay as you go, at $1.95 a minute",
    monthly: 30,
    included: 0,
    overage: 1.95,
    incrementSec: 1,
    afterCall: "not-stated",
    spam: "not-stated",
    note: "Rate falls from $1.95 toward $1.60 as usage grows; the usage tiers are not published",
    source: AF,
  },
  {
    id: "af-low",
    provider: "AnswerFirst",
    plan: "Pay as you go, at $1.60 a minute",
    monthly: 30,
    included: 0,
    overage: 1.6,
    incrementSec: 1,
    afterCall: "not-stated",
    spam: "not-stated",
    note: "The lowest published rate; the usage needed to reach it is not published",
    source: AF,
  },
  mp("50 minutes", 165, 50, 2.85),
  mp("100 minutes", 265, 100, 2.65),
  mp("250 minutes", 555, 250, 2.39),
  mp("500 minutes", 985, 500, 2.09),
];

export const planSources = [
  { provider: "Specialty Answering Service", url: SAS, how: "read directly" },
  { provider: "AnswerMTI", url: MTI, how: "read directly" },
  { provider: "MAP Communications", url: MAP, how: "read through a web-reading service (the site refuses scripted reads)" },
  { provider: "PATLive", url: PAT, how: "read directly" },
  { provider: "AnswerFirst", url: AF, how: "read through a web-reading service (the site shows a bot check to scripted reads)" },
  { provider: "Moneypenny", url: MP, how: "read directly" },
];

// ---------- The arithmetic, shared by the server-rendered example and the browser calculator ----------

export type CostInputs = {
  /** Calls answered in a month, spam included. */
  calls: number;
  /** Average talk time of a real call, in minutes. */
  avgMinutes: number;
  /** Share of calls that are spam or wrong numbers, 0-100. */
  spamPct: number;
  /** Talk time of a spam or wrong-number call, in seconds. */
  spamSeconds: number;
  /** After-call work per real call, in minutes. */
  afterCallMinutes: number;
};

export type PlanTerms = {
  monthly: number;
  included: number;
  overage: number;
  incrementSec: number;
  /** Seconds of after-call work the plan bills per call (null = all of it). 0 = none. */
  afterCallCapSec: number | null;
  billsSpam: boolean;
};

// Seconds are snapped to the millisecond first, so 0.7 min × 60 = 42.000000000000004 is not rounded up to 43.
const ceilTo = (seconds: number, step: number) => {
  const s = Math.round(seconds * 1000) / 1000;
  return step <= 1 ? Math.ceil(s) : Math.ceil(s / step) * step;
};

export function splitCalls(i: CostInputs) {
  const calls = Math.max(0, Math.round(i.calls));
  const spamCalls = Math.min(calls, Math.round((calls * Math.min(100, Math.max(0, i.spamPct))) / 100));
  return { calls, spamCalls, realCalls: calls - spamCalls };
}

export function perMinuteBill(i: CostInputs, t: PlanTerms) {
  const { spamCalls, realCalls } = splitCalls(i);
  const talkSec = Math.max(0, i.avgMinutes) * 60;
  const acwSec = Math.max(0, i.afterCallMinutes) * 60;
  const billedAcwSec = t.afterCallCapSec === null ? acwSec : Math.min(acwSec, t.afterCallCapSec);
  const realBilledSec = ceilTo(talkSec + billedAcwSec, t.incrementSec);
  const spamBilledSec = t.billsSpam ? ceilTo(Math.max(0, i.spamSeconds), t.incrementSec) : 0;
  const billedMinutes = (realCalls * realBilledSec + spamCalls * spamBilledSec) / 60;
  const talkMinutes = (realCalls * talkSec + spamCalls * Math.max(0, i.spamSeconds)) / 60;
  const overageMinutes = Math.max(0, billedMinutes - t.included);
  const total = t.monthly + overageMinutes * t.overage;
  return { realCalls, spamCalls, talkSec, billedAcwSec, realBilledSec, spamBilledSec, talkMinutes, billedMinutes, overageMinutes, total };
}

export function handleTimeHours(i: CostInputs, includeAfterCall: boolean) {
  const { realCalls } = splitCalls(i);
  const minutesPerCall = Math.max(0, i.avgMinutes) + (includeAfterCall ? Math.max(0, i.afterCallMinutes) : 0);
  const minutes = realCalls * minutesPerCall;
  return { realCalls, minutes, hours: minutes / 60 };
}

/** Terms a preset implies, filling anything the page does not state from the visitor's own choices. */
export function presetTerms(p: AnsweringPlan, fallback: { incrementSec: number; billsAfterCall: boolean; billsSpam: boolean }): PlanTerms {
  return {
    monthly: p.monthly,
    included: p.included,
    overage: p.overage,
    incrementSec: p.incrementSec ?? fallback.incrementSec,
    afterCallCapSec: p.afterCall === "not-billed" ? 0 : p.afterCall === "billed-up-to-180s" ? 180 : fallback.billsAfterCall ? null : 0,
    billsSpam: p.spam === "billed" ? true : fallback.billsSpam,
  };
}

export const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
