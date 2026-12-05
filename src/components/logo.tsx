import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "./ui";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-8 w-8", className)} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#2447f0" />
      <path
        d="M10.5 9.5h4.2c4.1 0 6.8 2.6 6.8 6.5s-2.7 6.5-6.8 6.5h-4.2z"
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle cx="23.5" cy="9.5" r="2.4" fill="#5c8dff" />
    </svg>
  );
}

export function Logo({ dark }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
      <LogoMark />
      <span className={cn("text-xl font-bold tracking-tight", dark ? "text-white" : "text-ink")}>{site.name}</span>
    </Link>
  );
}
