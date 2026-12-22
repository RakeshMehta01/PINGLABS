import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { EnquiryForm } from "@/components/contact/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact & Enquiry",
  description:
    "Send an enquiry to PINGLABS for live online Cisco CCNA training (India and international learners). Replies within 24–48 hours.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Quick enquiry."
        description="Pick your batch preference and drop any question - replies within 24–48 hours."
      />

      <section className="py-8 sm:py-16 bg-zinc-50">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8 lg:items-start">
            {/* Clean Rounded Form Card */}
            <div className="lg:col-span-8 min-w-0">
              <div className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-4 sm:p-8 shadow-xs">
                <Suspense
                  fallback={
                    <p className="text-sm text-zinc-500">Loading form…</p>
                  }
                >
                  <EnquiryForm />
                </Suspense>
              </div>
            </div>

            {/* Single Calm Side Card */}
            <aside className="lg:col-span-4 min-w-0">
              <div className="rounded-2xl sm:rounded-3xl bg-surface-dark text-white p-6 sm:p-7 space-y-6">
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF7A00]">
                    Direct Contact
                  </p>
                  <h2 className="text-xl font-bold tracking-tight">
                    Prefer writing directly?
                  </h2>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FF7A00]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs text-zinc-400">Email</p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="font-mono text-sm font-semibold text-white hover:text-[#FF7A00] transition"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FF7A00]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs text-zinc-400">Reply window</p>
                      <p className="text-sm font-medium text-white capitalize">
                        {siteConfig.contact.responseSla}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FF7A00]">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs text-zinc-400">No pressure</p>
                      <p className="text-xs leading-relaxed text-zinc-300 mt-0.5">
                        We share confirmed timings and fee details directly - no spam calls.
                      </p>
                    </div>
                  </div>
                </div>

                {siteConfig.socialLinks[0] ? (
                  <div className="border-t border-white/10 pt-4">
                    <a
                      href={siteConfig.socialLinks[0].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition"
                    >
                      LinkedIn ({siteConfig.name}) ↗
                    </a>
                  </div>
                ) : null}
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
