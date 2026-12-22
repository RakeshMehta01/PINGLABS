import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getResourceBySlug, resourceArticles } from "@/data/resources";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";

interface ResourcePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return resourceArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ResourcePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getResourceBySlug(slug);
  if (!article) return { title: "Resource Not Found" };

  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/resources/${article.slug}` },
  };
}

export default async function ResourceArticlePage({
  params,
}: ResourcePageProps) {
  const { slug } = await params;
  const article = getResourceBySlug(slug);

  if (!article) notFound();

  return (
    <article className="pt-24 pb-12 sm:pt-32 sm:pb-16">
      <Container>
        <div className="mx-auto max-w-3xl space-y-8">
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-ink-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Resources
          </Link>

          <header className="space-y-4 border-b border-border-default pb-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="neutral">{article.category}</Badge>
              <span className="font-mono text-xs text-ink-muted">
                {article.readTime}
              </span>
              <span className="text-xs text-ink-muted">
                · {article.publishedLabel}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-pl-black">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-ink-secondary">
              {article.summary}
            </p>
          </header>

          <div className="space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-pl-black">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para) => (
                  <p
                    key={para}
                    className="text-sm sm:text-base leading-relaxed text-ink-secondary"
                  >
                    {para}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="space-y-2 pt-1 text-sm sm:text-base leading-relaxed text-ink-secondary">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full pl-brand-gradient"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="border-t border-border-default pt-6 text-xs leading-relaxed text-ink-muted">
            {siteConfig.legal.trademarkNotice}
          </div>

          <div className="border-t-2 border-pl-black bg-zinc-50 p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-base font-bold text-pl-black">
                Want live guidance through these concepts?
              </p>
              <p className="text-sm text-ink-secondary">
                Explore the 40-hour live Cisco CCNA training program.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <LinkButton href="/courses/ccna" variant="secondary" size="sm">
                View CCNA
              </LinkButton>
              <LinkButton href="/contact" size="sm">
                Enquire Now
              </LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </article>
  );
}
