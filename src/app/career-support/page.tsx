import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, MessageSquare, Target, TrendingUp, XCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { IndustryCarousel } from "@/components/home/IndustryCarousel";

export const metadata: Metadata = {
  title: "Career Support",
  description:
    "Technical mock interviews, career guidance, and readiness-based recommendations — clearly distinguished from guaranteed placement.",
  alternates: { canonical: "/career-support" },
};

const roles = [
  "Network Support / Service Desk",
  "NOC Associate",
  "Junior Network Administrator",
  "IT Infra & Cloud Foundations",
];

const readinessSteps = [
  {
    step: "STEP 01",
    icon: Target,
    title: "Build core skills",
    text: "Complete 40 live hours, hands-on labs, and assignments so you understand concepts clearly.",
  },
  {
    step: "STEP 02",
    icon: MessageSquare,
    title: "Practice mock interviews",
    text: "Talk through real networking scenarios out loud and get simple, honest feedback.",
  },
  {
    step: "STEP 03",
    icon: TrendingUp,
    title: "Readiness & next steps",
    text: "Plan your certification and role focus — with possible recommendations when a suitable opportunity exists.",
  },
];

const interviewTopics = [
  { code: "01", title: "IPv4 Subnetting & VLSM", note: "Fast prefix math & usable ranges" },
  { code: "02", title: "VLANs, Trunks & STP", note: "Tagging, loops & port states" },
  { code: "03", title: "Static Routing & OSPF", note: "AD, metrics, DR/BDR & neighbors" },
  { code: "04", title: "NAT, DHCP & DNS", note: "Everyday IP service troubleshooting" },
  { code: "05", title: "ACLs & Switch Security", note: "Rule order, port security & DAI" },
  { code: "06", title: "Packet-Level Thinking", note: "Explaining how traffic moves end to end" },
];

export default function CareerSupportPage() {
  return (
    <>
      <PageHeader
        eyebrow="Career Support"
        title="Practical support. Clear expectations."
        description="We help you prepare thoughtfully for technical interviews and networking roles — while being transparent about what is and isn't included."
      />

      {/* What we provide vs Important clarity */}
      <section className="py-10 sm:py-16 bg-white">
        <Container className="space-y-12 sm:space-y-16">
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
            <div className="rounded-2xl sm:rounded-3xl bg-zinc-50 border border-zinc-200 p-5 sm:p-8 space-y-3 sm:space-y-4">
              <p className="inline-flex items-center gap-2 text-base font-bold text-pl-black">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                How we support you
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 leading-relaxed">
                <li>• Technical mock interview preparation</li>
                <li>• Career guidance &amp; constructive skill feedback</li>
                <li>• Potential recommendations when ready &amp; a suitable role exists</li>
              </ul>
            </div>

            <div className="rounded-2xl sm:rounded-3xl bg-surface-dark text-white p-5 sm:p-8 space-y-3 sm:space-y-4">
              <p className="inline-flex items-center gap-2 text-base font-bold text-white">
                <XCircle className="h-5 w-5 text-[#FF7A00]" aria-hidden="true" />
                Important clarity
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                <li>• Jobs, placements, and interviews are not guaranteed</li>
                <li>• Recommendations depend on readiness &amp; open opportunities</li>
                <li>• Official Cisco exam vouchers are separate</li>
              </ul>
            </div>
          </div>

          {/* 3-Step Career Readiness Flow */}
          <div className="space-y-5 sm:space-y-6">
            <div className="space-y-1">
              <p className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-pl-orange-accessible">
                How It Works
              </p>
              <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-pl-black">
                Three steps toward interview confidence
              </h2>
            </div>

            <div className="grid gap-3.5 sm:gap-5 md:grid-cols-3">
              {readinessSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-zinc-50 p-5 sm:p-7 space-y-3 sm:space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#CC0000]">
                        {item.step}
                      </span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white border border-zinc-200">
                        <Icon className="h-4 w-4 text-pl-black" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-pl-black">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-zinc-600">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Auto-scrolling Industry Carousel */}
      <IndustryCarousel />

      {/* Mock Interview Focus + Roles + CTA */}
      <section className="py-10 sm:py-16 bg-white">
        <Container className="space-y-12 sm:space-y-16">
          <div className="space-y-5 sm:space-y-6">
            <div className="space-y-1">
              <p className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-pl-orange-accessible">
                Mock Interview Prep
              </p>
              <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-pl-black">
                Topics we practice explaining out loud
              </h2>
            </div>

            <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {interviewTopics.map((topic) => (
                <div
                  key={topic.code}
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 sm:px-5 sm:py-4 space-y-1"
                >
                  <p className="font-mono text-[11px] font-semibold text-[#CC0000]">
                    {topic.code}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-pl-black">{topic.title}</p>
                  <p className="text-xs text-zinc-600">{topic.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 sm:space-y-4 text-center">
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-zinc-500">
              Typical roles where CCNA skills apply
            </p>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
              {roles.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-zinc-300 bg-white px-3.5 py-1.5 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-pl-black"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl sm:rounded-3xl bg-surface-dark text-white px-5 py-10 sm:px-14 sm:py-12 text-center space-y-4 sm:space-y-5">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              Questions about your next step?
            </h2>
            <p className="mx-auto max-w-md text-xs sm:text-base text-zinc-400">
              Tell us your background and preferred batch. Replies in 24–48 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 pt-1 max-w-xs sm:max-w-none mx-auto">
              <LinkButton href="/contact" size="lg" className="w-full sm:w-auto">
                Enquire Now
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/courses/ccna" variant="ghostLight" size="lg" className="w-full sm:w-auto">
                View CCNA Course
              </LinkButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
