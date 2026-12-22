import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { resourceArticles } from "@/data/resources";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Short original guides covering CCNA v1.1 vs v2.0, IPv4 subnetting, and Packet Tracer vs EVE-NG.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Helpful guides. Easy to read."
        description="Simple networking notes designed to help concepts click step by step."
      />

      <section className="py-10 sm:py-16 bg-white">
        <Container>
          <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
            {resourceArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/resources/${article.slug}`}
                className="group rounded-2xl sm:rounded-3xl border border-zinc-200 bg-zinc-50 p-5 sm:p-7 flex flex-col justify-between min-h-[180px] sm:min-h-[240px] transition hover:border-pl-black hover:bg-white hover:shadow-md"
              >
                <div className="space-y-2.5 sm:space-y-3">
                  <div className="flex items-center justify-between text-[11px] sm:text-xs font-mono text-zinc-500">
                    <span>{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold tracking-tight leading-snug text-pl-black group-hover:text-[#CC0000] transition">
                    {article.title}
                  </h2>
                </div>
                <div className="pt-4 sm:pt-6 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-pl-black">
                  Read guide <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
