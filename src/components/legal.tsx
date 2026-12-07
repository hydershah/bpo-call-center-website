import type { ReactNode } from "react";
import { Breadcrumbs } from "./sections";
import { Container } from "./ui";

export function LegalPage({
  title,
  path,
  updated,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <Container className="max-w-3xl py-14 md:py-20">
      <Breadcrumbs items={[{ name: title, path }]} />
      <h1 className="mt-8 text-[40px] leading-[44px] font-normal md:text-5xl md:leading-[52px]">{title}</h1>
      <p className="mt-4 text-sm text-slate-500">Last updated: {updated}</p>
      <div className="prose-article mt-10">{children}</div>
    </Container>
  );
}
