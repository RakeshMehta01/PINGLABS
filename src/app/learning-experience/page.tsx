import type { Metadata } from "next";
import {
  ClipboardCheck,
  FolderOpen,
  Laptop,
  MessageSquare,
  MonitorPlay,
  Terminal,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Learning Experience",
  description:
    "Live online classes, simple English instruction, Packet Tracer & EVE-NG labs, mock tests, and session recordings.",
  alternates: { canonical: "/learning-experience" },
};

const cards = [
  {
    icon: MonitorPlay,
    title: "40 Live Hours",
    text: "Interactive live online sessions with Q&A.",
  },
  {
    icon: Terminal,
    title: "Packet Tracer & EVE-NG",
    text: "Start easy and grow into hands-on troubleshooting.",
  },
  {
    icon: MessageSquare,
    title: "Simple English",
    text: "Clear, easy-to-follow explanations for every learner.",
  },
  {
    icon: ClipboardCheck,
    title: "Labs & Mock Tests",
    text: "Assignments and CCNA-style practice to check progress.",
  },
  {
    icon: FolderOpen,
    title: "Session Recordings*",
    text: "Lifetime access to completed recordings after completion.",
  },
  {
    icon: Laptop,
    title: "Join Anywhere",
    text: "India or worldwide — just a laptop and stable internet.",
  },
];

export default function LearningExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Learning Experience"
        title="Learn by building real networks."
        description="40 live online hours backed by real labs, mock tests, and session recordings."
      />

      <section className="py-10 sm:py-16 bg-white">
        <Container className="space-y-8 sm:space-y-12">
          <div className="grid gap-3.5 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-zinc-50 p-5 sm:p-7 space-y-3 sm:space-y-4 transition hover:border-zinc-400"
                >
                  <div className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl bg-white border border-zinc-200">
                    <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5 text-[#CC0000]" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-lg sm:text-xl font-bold tracking-tight text-pl-black">
                      {card.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{card.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl sm:rounded-3xl bg-surface-dark text-white p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1 max-w-lg">
              <p className="text-base sm:text-lg font-bold">
                *Recordings are for your personal revision.
              </p>
              <p className="text-xs sm:text-sm text-zinc-400">
                {siteConfig.delivery.recordingAccessPolicySummary}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 shrink-0">
              <LinkButton href="/courses/ccna#curriculum" variant="ghostLight" className="w-full sm:w-auto">
                View Syllabus
              </LinkButton>
              <LinkButton href="/contact" className="w-full sm:w-auto">Enquire Now</LinkButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
