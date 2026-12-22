import Link from "next/link";
import { ArrowRight, ArrowUpRight, MonitorPlay, ShieldCheck, Terminal } from "lucide-react";
import { siteConfig } from "@/config/site";
import { coursePricing, formatOriginalPrice, formatPrice } from "@/config/pricing";
import { ccnaCourse } from "@/data/courses/ccna";
import { plannedPillars } from "@/data/courses";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { InteractiveLabHub } from "@/components/home/InteractiveLabHub";
import { TechTicker } from "@/components/home/TechTicker";
import { QuickCcnaQuiz } from "@/components/home/QuickCcnaQuiz";
import { IndustryCarousel } from "@/components/home/IndustryCarousel";

const audienceChips = [
  "College Students",
  "Fresh Graduates",
  "Working IT Pros",
  "Career Changers",
  "Global Learners",
];

const compactModuleLabels: Record<string, string> = {
  M1: "Foundations & OSI",
  M2: "IPv4 & Subnetting",
  M3: "Routing & OSPF",
  M4: "VLANs, STP & Trunks",
  M5: "ACLs, NAT & Services",
  M6: "IPv6 & Campus",
  M7: "Wireless, QoS & VPN",
  M8: "Automation & v2.0",
};

const simpleSteps = [
  { num: "01", title: "Send an enquiry", text: "Pick Weekday or Weekend." },
  { num: "02", title: "Get schedule details", text: "Confirmed dates & timings shared." },
  { num: "03", title: "Join live & practice", text: "40 hours of labs and Q&A." },
];

export default function HomePage() {
  const ccnaPrice = coursePricing.ccna;

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.brandAssets.wordmark.src}`,
    email: siteConfig.contact.email,
    sameAs: siteConfig.socialLinks.map((s) => s.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* 1. ELECTRIC MINIMAL HERO */}
      <section className="relative overflow-hidden bg-surface-dark text-white pt-24 pb-12 sm:pt-32 sm:pb-24">
        <div
          className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[520px] sm:h-[520px] sm:w-[700px] rounded-full opacity-25 blur-[110px]"
          style={{
            background: "radial-gradient(circle, #FF7A00 0%, #FF0000 45%, transparent 72%)",
          }}
          aria-hidden="true"
        />
        <Container className="relative">
          <div className="mx-auto max-w-4xl text-center space-y-4 sm:space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs font-medium text-zinc-200">
              <span className="h-2 w-2 rounded-full bg-[#FF7A00]" aria-hidden="true" />
              Live Online · Cisco CCNA 200-301
            </span>

            <h1 className="text-[32px] sm:text-5xl lg:text-[72px] font-bold tracking-[-0.035em] leading-[1.06] sm:leading-[1.02] text-white">
              Understand networks.
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(90deg, #FF4D4D 0%, #FF9433 100%)",
                }}
              >
                Build real skills.
              </span>
            </h1>

            <p className="mx-auto max-w-xl text-sm sm:text-lg lg:text-xl text-zinc-300 leading-relaxed">
              40 live hours. Packet Tracer &amp; EVE-NG labs. Simple English.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 pt-1 sm:pt-2 max-w-xs sm:max-w-none mx-auto">
              <LinkButton href="/contact" size="lg" className="w-full sm:w-auto">
                <span>Enquire -</span>
                {ccnaPrice && formatOriginalPrice(ccnaPrice) ? (
                  <span className="line-through opacity-75 font-normal tabular-nums">
                    {formatOriginalPrice(ccnaPrice)}
                  </span>
                ) : null}
                <span className="tabular-nums">
                  {ccnaPrice ? formatPrice(ccnaPrice) : "₹3,999"}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/courses/ccna" variant="ghostLight" size="lg" className="w-full sm:w-auto">
                View CCNA Course
              </LinkButton>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-6 gap-y-1.5 pt-2 sm:pt-4 text-[11px] sm:text-xs text-zinc-400">
              <span>Live Online Classes</span>
              <span aria-hidden="true">•</span>
              <span>Session Recordings*</span>
              <span aria-hidden="true">•</span>
              <span>India &amp; Worldwide</span>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. AUTO-SCROLLING TECHNOLOGIES & PROTOCOLS TICKER */}
      <TechTicker />

      {/* 3. INTERACTIVE 5-SECOND LAB (SUBNET PLAYGROUND + PACKET TRACER) */}
      <section className="relative bg-white py-10 sm:py-16 lg:py-20">
        <Container>
          <InteractiveLabHub />
        </Container>
      </section>

      {/* 4. HIGH-CONTRAST 3-CARD BENTO */}
      <section className="bg-white pb-10 sm:pb-16 lg:pb-20">
        <Container>
          <div className="grid gap-3.5 sm:gap-5 lg:grid-cols-3">
            <div className="rounded-2xl sm:rounded-3xl bg-surface-dark text-white p-5 sm:p-8 flex flex-col justify-between min-h-[160px] sm:min-h-[240px]">
              <div className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl bg-white/10">
                <Terminal className="h-4 w-4 sm:h-5 sm:w-5 text-[#FF7A00]" aria-hidden="true" />
              </div>
              <div className="space-y-1.5 sm:space-y-2 pt-5 sm:pt-8">
                <p className="text-2xl sm:text-4xl font-bold tracking-tight">40 Hours</p>
                <p className="text-xs sm:text-sm text-zinc-400">
                  Hands-on live labs in Packet Tracer &amp; EVE-NG.
                </p>
                <Link
                  href="/learning-experience"
                  className="inline-flex items-center gap-1.5 pt-1 sm:pt-2 text-xs sm:text-sm font-semibold text-white hover:text-[#FF7A00] transition"
                >
                  How classes work <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div
              className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col justify-between min-h-[160px] sm:min-h-[240px] text-black"
              style={{
                background: "linear-gradient(135deg, #FF7A00 0%, #FF9E44 100%)",
              }}
            >
              <div className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl bg-black/10">
                <MonitorPlay className="h-4 w-4 sm:h-5 sm:w-5 text-black" aria-hidden="true" />
              </div>
              <div className="space-y-1 sm:space-y-2 pt-5 sm:pt-8">
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-black/75">
                  {ccnaPrice?.label ?? "Founding Batch Fee"}
                </p>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  {ccnaPrice && formatOriginalPrice(ccnaPrice) ? (
                    <span className="text-lg sm:text-2xl font-semibold line-through text-black/55 tabular-nums">
                      {formatOriginalPrice(ccnaPrice)}
                    </span>
                  ) : null}
                  <p className="text-3xl sm:text-5xl font-bold tracking-tight tabular-nums">
                    {ccnaPrice ? formatPrice(ccnaPrice) : "₹3,999"}
                  </p>
                </div>
                <p className="text-xs sm:text-sm font-medium text-black/80">
                  Full one-time fee. Exam voucher is separate.
                </p>
              </div>
            </div>

            <div className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-zinc-50 text-pl-black p-5 sm:p-8 flex flex-col justify-between min-h-[160px] sm:min-h-[240px]">
              <div className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl bg-white border border-zinc-200">
                <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5 text-[#CC0000]" aria-hidden="true" />
              </div>
              <div className="space-y-1.5 sm:space-y-2 pt-5 sm:pt-8">
                <p className="text-2xl sm:text-3xl font-bold tracking-tight">Career Readiness</p>
                <p className="text-xs sm:text-sm text-zinc-600">
                  Mock interviews, guidance &amp; readiness-based recommendations.
                </p>
                <Link
                  href="/career-support"
                  className="inline-flex items-center gap-1.5 pt-1 sm:pt-2 text-xs sm:text-sm font-semibold text-pl-black hover:text-[#CC0000] transition"
                >
                  Career support <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. ENGAGING SPLIT: 3-QUESTION QUIZ + COMPACT M1–M8 PEEK */}
      <section className="border-t border-zinc-200 bg-zinc-50 py-10 sm:py-16 lg:py-20">
        <Container>
          <div className="grid gap-5 sm:gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6">
              <QuickCcnaQuiz />
            </div>

            <div className="lg:col-span-6 rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-0 sm:h-[390px]">
              <div className="space-y-1 sm:space-y-1.5 shrink-0">
                <p className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-pl-orange-accessible">
                  Inside The Course
                </p>
                <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-pl-black">
                  8 modules. Core v1.1 + v2.0 bridge.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                {ccnaCourse.modules.map((mod) => (
                  <Link
                    key={mod.id}
                    href="/courses/ccna#curriculum"
                    className="flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm font-medium text-pl-black transition hover:border-pl-black hover:bg-white"
                  >
                    <span className="font-mono text-[11px] sm:text-xs font-semibold text-[#CC0000] shrink-0">
                      {mod.id}
                    </span>
                    <span className="whitespace-nowrap">
                      {compactModuleLabels[mod.id] ?? mod.title}
                    </span>
                  </Link>
                ))}
              </div>

              <Link
                href="/courses/ccna#curriculum"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-pl-black hover:text-[#CC0000] transition shrink-0"
              >
                Explore full topic list <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. SIMPLE 3-STEP FLOW + AUDIENCE + ROADMAP */}
      <section className="border-t border-zinc-200 bg-white py-10 sm:py-16 lg:py-20">
        <Container className="space-y-10 sm:space-y-14">
          <div className="grid gap-3.5 sm:gap-6 sm:grid-cols-3">
            {simpleSteps.map((s) => (
              <div key={s.num} className="rounded-2xl sm:rounded-3xl bg-zinc-50 border border-zinc-200 p-5 sm:p-6 space-y-1.5 sm:space-y-2">
                <span className="font-mono text-[11px] sm:text-xs font-semibold text-[#CC0000]">
                  STEP {s.num}
                </span>
                <p className="text-base sm:text-lg font-bold text-pl-black">{s.title}</p>
                <p className="text-xs sm:text-sm text-zinc-600">{s.text}</p>
              </div>
            ))}
          </div>

          <div className="text-center space-y-4 sm:space-y-6">
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-zinc-500">
              Built for every starting line
            </p>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
              {audienceChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-zinc-300 bg-white px-3.5 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm font-semibold text-pl-black"
                >
                  {chip}
                </span>
              ))}
            </div>
            <div className="pt-1 sm:pt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] sm:text-xs font-medium text-zinc-500">
              {plannedPillars.map((pillar) => (
                <span key={pillar.name} className="inline-flex items-center gap-1.5 sm:gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      pillar.active ? "bg-[#CC0000]" : "bg-zinc-300"
                    }`}
                    aria-hidden="true"
                  />
                  <span className={pillar.active ? "text-pl-black font-semibold" : ""}>
                    {pillar.name}
                  </span>
                  {pillar.active ? null : <span className="text-zinc-400">(Soon)</span>}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 7. AUTO-SCROLLING INDUSTRY CAROUSEL (OPTION B) */}
      <IndustryCarousel />

      {/* 8. PUNCHY CLOSING CTA */}
      <section className="bg-white py-12 sm:py-20">
        <Container>
          <div className="rounded-2xl sm:rounded-3xl bg-surface-dark text-white px-5 py-10 sm:px-14 sm:py-14 text-center space-y-4 sm:space-y-6">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-tight">
              Ready for the founding batch?
            </h2>
            <p className="mx-auto max-w-md text-xs sm:text-base text-zinc-400">
              Weekday or Weekend · Dates TBC · Replies in 24–48 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 pt-1 max-w-xs sm:max-w-none mx-auto">
              <LinkButton href="/contact" size="lg" className="w-full sm:w-auto">
                Enquire Now
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/courses/ccna#curriculum" variant="ghostLight" size="lg" className="w-full sm:w-auto">
                Browse M1–M8 Syllabus
              </LinkButton>
            </div>
            <p className="text-[11px] sm:text-xs text-zinc-500 pt-1 sm:pt-2">
              *Lifetime access to completed recordings after course completion, subject to policy.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
