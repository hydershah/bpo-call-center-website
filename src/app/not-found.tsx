import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-sm font-semibold tracking-wider text-brand-600 uppercase">404</p>
      <h1 className="mt-3 text-[40px] leading-[44px] font-normal md:text-5xl md:leading-[52px]">We couldn&apos;t find that page</h1>
      <p className="mt-4 max-w-md text-lg text-slate-600">
        The page may have moved. Try one of these instead.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/" arrow>
          Go home
        </ButtonLink>
        <ButtonLink href="/services/lead-generation" variant="secondary">
          Lead generation
        </ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          Contact us
        </ButtonLink>
      </div>
    </Container>
  );
}
