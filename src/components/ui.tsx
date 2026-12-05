import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function Section({
  id,
  className,
  children,
  tone = "white",
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  tone?: "white" | "muted" | "dark";
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 md:py-28",
        tone === "muted" && "bg-slate-50",
        tone === "dark" && "bg-ink text-slate-300",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-sm font-semibold tracking-wide uppercase",
        dark ? "text-brand-300" : "text-brand-600",
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dark ? "bg-brand-300" : "bg-brand-500")} />
      {children}
    </p>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  dark,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <Heading
        className={cn(
          "mt-3 text-3xl font-semibold md:text-[42px] md:leading-[1.1]",
          dark && "text-white",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className={cn("mt-5 text-lg leading-8", dark ? "text-slate-400" : "text-slate-600")}>
          {description}
        </p>
      )}
    </div>
  );
}

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "ghost" | "white";
  size?: "md" | "lg";
  arrow?: boolean;
};

export function ButtonLink({ variant = "primary", size = "md", arrow, className, children, ...props }: ButtonProps) {
  return (
    <Link
      {...props}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200",
        size === "md" ? "h-11 px-5 text-sm" : "h-13 px-7 text-base",
        variant === "primary" &&
          "bg-brand-600 text-white shadow-[0_8px_24px_-8px_rgb(36_71_240/0.6)] hover:bg-brand-700 hover:shadow-[0_10px_28px_-8px_rgb(36_71_240/0.7)]",
        variant === "secondary" && "border border-slate-300 bg-white text-ink hover:border-slate-400 hover:bg-slate-50",
        variant === "ghost" && "text-ink hover:bg-slate-100",
        variant === "white" && "bg-white text-ink hover:bg-slate-100",
        className,
      )}
    >
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
    </Link>
  );
}

export function CheckList({ items, dark, className }: { items: readonly string[]; dark?: boolean; className?: string }) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            className={cn(
              "mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full",
              dark ? "bg-brand-500/20 text-brand-300" : "bg-brand-50 text-brand-600",
            )}
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <span className={dark ? "text-slate-300" : "text-slate-700"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
