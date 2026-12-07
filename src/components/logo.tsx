import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "./ui";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-8 w-8", className)} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#101010" />
      <path
        d="M10.5 9.5h4.2c4.1 0 6.8 2.6 6.8 6.5s-2.7 6.5-6.8 6.5h-4.2z"
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle cx="23.5" cy="9.5" r="2.4" fill="#ff5e00" />
    </svg>
  );
}

// Helpware-style wordmark: bold caps name with an orange full stop.
export function Logo({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex min-h-11 items-center text-[22px] leading-none font-extrabold tracking-[-0.02em] uppercase", dark ? "text-white" : "text-ink", className)}
      aria-label={`${site.name} home`}
    >
      {site.name}
      <span className="text-brand-500" aria-hidden="true">
        .
      </span>
    </Link>
  );
}
