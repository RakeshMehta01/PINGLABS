import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-surface-dark pt-24 pb-10 sm:pt-32 sm:pb-16 text-white">
      <div className="pointer-events-none absolute inset-0 pl-hero-glow opacity-80" aria-hidden="true" />
      <Container className="relative">
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#FF7A00]">
            {eyebrow}
          </span>
          <h1 className="text-[28px] sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-white">
            {title}
          </h1>
          <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-zinc-300 max-w-xl">
            {description}
          </p>
          {children ? <div className="pt-1.5 sm:pt-2">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}
