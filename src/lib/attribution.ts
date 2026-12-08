/**
 * Lead attribution helpers shared by the browser (capture) and /api/contact (re-sanitizing).
 *
 * Kept as separate fields on purpose: the first page a visitor ever landed on, the landing page and
 * referrer of the current session, the tagged campaign, the page the form was sent from and the
 * visitor's own answer to "How did you hear about us?". A campaign tag alone cannot tell us which
 * prompt, cited page or ranking produced a lead, so none of these fields is merged into another.
 *
 * No personal data: paths are stored without query strings, referrers as host names only, and
 * UTM values that look like an email address are dropped.
 */

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
export type UtmKey = (typeof UTM_KEYS)[number];

export const ATTRIBUTION_FIELDS = [
  "page",
  "first_landing",
  "first_referrer",
  "first_seen",
  "session_landing",
  "referrer",
  ...UTM_KEYS,
] as const;
export type AttributionField = (typeof ATTRIBUTION_FIELDS)[number];
export type Attribution = Partial<Record<AttributionField, string>>;

export const FIRST_KEY = "cb_attr_first";
export const SESSION_KEY = "cb_attr_session";

/** A URL path only: no query or fragment, safe characters, at most 200 characters. */
export function cleanPath(v: unknown): string {
  if (typeof v !== "string") return "";
  const path = v.split(/[?#]/)[0].trim();
  if (!path.startsWith("/")) return "";
  return path.replace(/[^A-Za-z0-9/_\-.~]/g, "").slice(0, 200);
}

/** A host name only, lower case, at most 100 characters. Accepts a host or a full URL. */
export function cleanHost(v: unknown): string {
  if (typeof v !== "string" || !v.trim()) return "";
  let host = v.trim();
  try {
    if (/^[a-z][a-z0-9+.-]*:\/\//i.test(host)) host = new URL(host).hostname;
  } catch {
    return "";
  }
  host = host.toLowerCase().replace(/[^a-z0-9.-]/g, "");
  return host.slice(0, 100);
}

/** A campaign tag value: printable, no email addresses, at most 100 characters. */
export function cleanUtm(v: unknown): string {
  if (typeof v !== "string") return "";
  const value = v.trim();
  if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(value)) return "";
  return value
    .replace(/[^A-Za-z0-9 _.+\-/:|]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);
}

/** YYYY-MM-DD only. */
export function cleanDate(v: unknown): string {
  return typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v) ? v.slice(0, 10) : "";
}

/** Re-sanitize every attribution field from an untrusted object. Empty values are left out. */
export function sanitizeAttribution(input: Record<string, unknown>): Attribution {
  const out: Attribution = {};
  const set = (k: AttributionField, v: string) => {
    if (v) out[k] = v;
  };
  set("page", cleanPath(input.page));
  set("first_landing", cleanPath(input.first_landing));
  set("first_referrer", cleanHost(input.first_referrer));
  set("first_seen", cleanDate(input.first_seen));
  set("session_landing", cleanPath(input.session_landing));
  set("referrer", cleanHost(input.referrer));
  for (const k of UTM_KEYS) set(k, cleanUtm(input[k]));
  return out;
}

type Touch = { landing: string; referrer: string; seen: string; utm: Partial<Record<UtmKey, string>> };

function readTouch(storage: Storage, key: string): Touch | null {
  try {
    const raw = storage.getItem(key);
    return raw ? (JSON.parse(raw) as Touch) : null;
  } catch {
    return null;
  }
}

/** Browser only. Records the first-ever and per-session entry once; later page views change nothing. */
export function recordTouch(): void {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const utm: Partial<Record<UtmKey, string>> = {};
  for (const k of UTM_KEYS) {
    const v = cleanUtm(params.get(k));
    if (v) utm[k] = v;
  }
  const refHost = cleanHost(document.referrer);
  const touch: Touch = {
    landing: cleanPath(window.location.pathname),
    referrer: refHost && refHost !== window.location.hostname ? refHost : "",
    seen: new Date().toISOString().slice(0, 10),
    utm,
  };
  try {
    if (!readTouch(window.localStorage, FIRST_KEY)) window.localStorage.setItem(FIRST_KEY, JSON.stringify(touch));
  } catch {
    /* storage blocked: the session record below still works where allowed */
  }
  try {
    const session = readTouch(window.sessionStorage, SESSION_KEY);
    if (!session) {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(touch));
    } else if (Object.keys(utm).length) {
      // A newly tagged link inside the same session replaces the session's campaign only.
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify({ ...session, utm }));
    }
  } catch {
    /* ignore */
  }
}

/** Browser only. The attribution fields to send with a form, already sanitized. */
export function currentAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  let first: Touch | null = null;
  let session: Touch | null = null;
  try {
    first = readTouch(window.localStorage, FIRST_KEY);
  } catch {
    /* ignore */
  }
  try {
    session = readTouch(window.sessionStorage, SESSION_KEY);
  } catch {
    /* ignore */
  }
  const utm = session && Object.keys(session.utm ?? {}).length ? session.utm : (first?.utm ?? {});
  return sanitizeAttribution({
    page: window.location.pathname,
    first_landing: first?.landing,
    first_referrer: first?.referrer,
    first_seen: first?.seen,
    session_landing: session?.landing,
    referrer: session?.referrer,
    ...utm,
  });
}
