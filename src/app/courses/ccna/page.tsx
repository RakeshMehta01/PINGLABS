import type { Metadata } from "next";
import {
  ArrowUpRight,
  Calendar,
  Clock,
  FolderOpen,
  Info,
  Laptop,
  MessageSquare,
  Terminal,
  Ticket,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { coursePricing, formatOriginalPrice, formatPrice } from "@/config/pricing";
import { ccnaCourse } from "@/data/courses/ccna";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { CurriculumAccordion } from "@/components/course/CurriculumAccordion";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const metadata: Metadata = {
  title: "Cisco CCNA Training (200-301)",
  description:
    "Live online Cisco CCNA training by PINGLABS: 40 live hours, Packet Tracer & EVE-NG labs, simple English instruction, ₹3,999 Founding Batch Fee (down from ₹14,999).",
  alternates: { canonical: "/courses/ccna" },
};

const highlights = [
  { icon: Clock, title: "40 Live Hours", text: "Interactive sessions & Q&A" },
  { icon: Terminal, title: "Real Lab Practice", text: "Packet Tracer & EVE-NG" },
  { icon: MessageSquare, title: "Simple English", text: "Clear, beginner-friendly pace" },
  { icon: FolderOpen, title: "Session Recordings*", text: "For personal revision" },
];

export default function CcnaCoursePage() {
  const price = coursePricing.ccna;

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${ccnaCourse.title} (${ccnaCourse.examCode})`,
    description: ccnaCourse.description,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    courseMode: "online",
    inLanguage: "en",
    ...(price
      ? {
          offers: {
            "@type": "Offer",
            price: price.amount,
            priceCurrency: price.currency,
            category: "Founding Batch Fee",
            url: `${siteConfig.url}/courses/ccna`,
          },
        }
      : {}),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ccnaCourse.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageHeader
        eyebrow="CCNA 200-301 · Live Online"
        title="Cisco CCNA Training"
        description="Learn networking clearly from fundamentals to routing, switching, security, and v2.0 bridge topics."
      />

      <section className="py-10 sm:py-16 bg-white">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 lg:items-start">
            {/* Main Content (Compact & Easy to Scan) */}
            <div className="lg:col-span-8 space-y-10 sm:space-y-12">
              {/* 4 Icon Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 sm:p-4 space-y-2 sm:space-y-2.5"
                    >
                      <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-white border border-zinc-200 text-[#CC0000]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-pl-black leading-tight">
                          {item.title}
                        </p>
                        <p className="text-[11px] sm:text-xs text-zinc-500 mt-0.5 leading-snug">{item.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Curriculum Accordion */}
              <div className="space-y-4" id="curriculum">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-pl-orange-accessible">
                      Syllabus
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-pl-black">
                      What you&apos;ll learn (M1–M8)
                    </h2>
                  </div>
                  <p className="text-xs text-zinc-500">
                    v1.1 core + v2.0 overview topics
                  </p>
                </div>
                <CurriculumAccordion modules={ccnaCourse.modules} />
              </div>

              {/* Compact Batch Preference Row */}
              <div
                id="batches"
                className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-zinc-200 text-[#CC0000]">
                    <Calendar className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-pl-black">
                      Weekday &amp; Weekend options
                    </h2>
                    <p className="text-xs text-zinc-600 mt-0.5">
                      Start dates, timings &amp; time zone are to be announced.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <LinkButton href="/contact?batch=weekday" variant="secondary" size="sm">
                    Weekday
                  </LinkButton>
                  <LinkButton href="/contact?batch=weekend" variant="secondary" size="sm">
                    Weekend
                  </LinkButton>
                </div>
              </div>

              {/* Prerequisites & Exam Note (Compact 2-Column) */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-zinc-200 bg-white p-5 space-y-2.5">
                  <p className="inline-flex items-center gap-2 text-sm font-bold text-pl-black">
                    <Laptop className="h-4 w-4 text-[#CC0000]" aria-hidden="true" />
                    What you need
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-600">
                    Basic computer skills, a laptop or desktop, and stable internet. No prior networking certification or coding needed.
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-5 space-y-2.5">
                  <p className="inline-flex items-center gap-2 text-sm font-bold text-pl-black">
                    <Info className="h-4 w-4 text-[#CC0000]" aria-hidden="true" />
                    Good to know
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-600">
                    *Lifetime access to completed recordings after course completion (subject to policy). Independent training — official Cisco exam vouchers are separate.
                  </p>
                </div>
              </div>

              {/* Compact FAQs */}
              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-pl-black">
                  Quick FAQs
                </h2>
                <FaqAccordion items={ccnaCourse.faqs} />
              </div>
            </div>

            {/* Sticky Course Fee Card */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-2xl sm:rounded-3xl bg-surface-dark text-white p-5 sm:p-7 space-y-4 sm:space-y-5 shadow-xl">
                {price ? (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF7A00]">
                      {price.label}
                    </p>
                    <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                      {formatOriginalPrice(price) ? (
                        <span className="text-lg sm:text-xl font-medium line-through text-zinc-500 tabular-nums">
                          {formatOriginalPrice(price)}
                        </span>
                      ) : null}
                      <p className="text-3xl sm:text-4xl font-bold tabular-nums tracking-tight text-white">
                        {formatPrice(price)}
                      </p>
                    </div>
                    {price.taxNote ? (
                      <p className="mt-1.5 text-xs text-zinc-400">
                        {price.taxNote}
                      </p>
                    ) : null}
                  </div>
                ) : null}

                <dl className="divide-y divide-white/10 border-y border-white/10 text-sm">
                  <div className="flex items-center justify-between gap-2 py-3">
                    <dt className="inline-flex items-center gap-2 text-zinc-400">
                      <Clock className="h-4 w-4 text-[#FF7A00]" aria-hidden="true" />
                      Live Hours
                    </dt>
                    <dd className="font-semibold text-white">
                      {ccnaCourse.liveHoursLabel ?? "TBC"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-3">
                    <dt className="inline-flex items-center gap-2 text-zinc-400">
                      <Terminal className="h-4 w-4 text-[#FF7A00]" aria-hidden="true" />
                      Labs
                    </dt>
                    <dd className="text-right font-medium text-white">
                      Packet Tracer &amp; EVE-NG
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-3">
                    <dt className="inline-flex items-center gap-2 text-zinc-400">
                      <MessageSquare className="h-4 w-4 text-[#FF7A00]" aria-hidden="true" />
                      Language
                    </dt>
                    <dd className="font-medium text-white">
                      {ccnaCourse.languageLabel}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-3">
                    <dt className="inline-flex items-center gap-2 text-zinc-400">
                      <Calendar className="h-4 w-4 text-[#FF7A00]" aria-hidden="true" />
                      Dates
                    </dt>
                    <dd className="text-zinc-300">To be announced</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-3">
                    <dt className="inline-flex items-center gap-2 text-zinc-400">
                      <Ticket className="h-4 w-4 text-[#FF7A00]" aria-hidden="true" />
                      Exam Voucher
                    </dt>
                    <dd className="font-medium text-[#FF7A00]">Separate</dd>
                  </div>
                </dl>

                <LinkButton href="/contact" size="lg" className="w-full">
                  Enquire Now
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>

                <p className="text-xs leading-relaxed text-zinc-400">
                  Replies within 24–48 hours. Payment instructions are shared after batch confirmation.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
