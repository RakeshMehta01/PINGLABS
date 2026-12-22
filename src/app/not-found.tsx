import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="pt-28 pb-20 sm:pt-36 sm:pb-28">
      <Container className="text-center space-y-5">
        <p className="font-mono text-sm font-semibold text-pl-red-accessible">
          404 · Page Not Found
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-pl-black">
          We couldn&apos;t find that page.
        </h1>
        <p className="mx-auto max-w-md text-sm sm:text-base text-ink-secondary">
          The page you&apos;re looking for may have moved or doesn&apos;t exist. Head back home or explore the Cisco CCNA training page.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <LinkButton href="/">Go to Homepage</LinkButton>
          <LinkButton href="/courses/ccna" variant="secondary">
            Explore CCNA
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
