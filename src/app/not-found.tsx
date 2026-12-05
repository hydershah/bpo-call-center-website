import Link from "next/link";
import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-sm font-semibold tracking-wider text-brand-600 uppercase">404</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-5xl">We couldn&apos;t find that page</h1>
      <p className="mt-4 max-w-md text-lg text-slate-600">
        The page may have moved. Try one of these instead.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/" arrow>
          Go home
        </ButtonLink>
        <ButtonLink href="/services" variant="secondary">
          Services
        </ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          Contact us
        </ButtonLink>
      </div>
      <Link href="/blog" className="mt-8 text-sm font-semibold text-brand-600">
        Or browse our guides →
      </Link>
    </Container>
  );
}
