import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { coursePricing, formatOriginalPrice, formatPrice } from "@/config/pricing";
import { plannedPillars } from "@/data/courses";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "About PINGLABS",
  description:
    "Live online Network and Security training focused on concepts, transparency, and practical skills.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const ccnaPrice = coursePricing.ccna;
  const originalFee = ccnaPrice ? formatOriginalPrice(ccnaPrice) : "₹14,999";

  return (
    <>
      <PageHeader
        eyebrow="About PINGLABS"
        title="Clear, practical networking training."
        description="Built around real concepts, transparent pricing, and hands-on lab practice."
      />

      <section className="py-10 sm:py-16 bg-white">
        <Container className="space-y-10 sm:space-y-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 lg:items-center">
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-2xl sm:rounded-3xl bg-zinc-50 border border-zinc-200 p-4 sm:p-6 space-y-1">
                  <p className="text-2xl sm:text-3xl font-bold text-pl-black">40 hrs</p>
                  <p className="text-xs sm:text-sm text-zinc-600">Live online classes</p>
                </div>
                <div className="rounded-2xl sm:rounded-3xl bg-zinc-50 border border-zinc-200 p-4 sm:p-6 space-y-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    {originalFee ? (
                      <span className="text-sm sm:text-base font-semibold line-through text-zinc-400 tabular-nums">
                        {originalFee}
                      </span>
                    ) : null}
                    <p className="text-2xl sm:text-3xl font-bold text-pl-black tabular-nums">
                      {ccnaPrice ? formatPrice(ccnaPrice) : "₹3,999"}
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-600">
                    {ccnaPrice?.label ?? "Founding Batch Fee"}
                  </p>
                </div>
                <div className="rounded-2xl sm:rounded-3xl bg-zinc-50 border border-zinc-200 p-4 sm:p-6 space-y-1">
                  <p className="text-base sm:text-xl font-bold text-pl-black leading-snug">Packet Tracer + EVE-NG</p>
                  <p className="text-xs sm:text-sm text-zinc-600">Real hands-on lab stack</p>
                </div>
                <div className="rounded-2xl sm:rounded-3xl bg-zinc-50 border border-zinc-200 p-4 sm:p-6 space-y-1">
                  <p className="text-base sm:text-xl font-bold text-pl-black leading-snug">Simple English</p>
                  <p className="text-xs sm:text-sm text-zinc-600">Clear, beginner-friendly delivery</p>
                </div>
              </div>
              <p className="text-[11px] sm:text-xs text-zinc-500">{siteConfig.legal.trademarkNotice}</p>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 max-w-[260px] sm:max-w-xs w-full text-center space-y-2 shadow-sm">
                <Image
                  src={siteConfig.brandAssets.emblem.src}
                  alt={siteConfig.brandAssets.emblem.alt}
                  width={siteConfig.brandAssets.emblem.width}
                  height={siteConfig.brandAssets.emblem.height}
                  className="mx-auto h-40 w-40 sm:h-52 sm:w-52 object-contain"
                />
                <p className="text-[11px] sm:text-xs text-zinc-500">
                  Networking · Cybersecurity · Cloud · IT Training
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {plannedPillars.map((p) => (
              <span
                key={p.name}
                className={`rounded-full border px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold ${
                  p.active
                    ? "border-pl-black bg-pl-black text-white"
                    : "border-zinc-200 bg-zinc-50 text-zinc-500"
                }`}
              >
                {p.name} {!p.active ? "· Soon" : ""}
              </span>
            ))}
          </div>

          <div className="rounded-2xl sm:rounded-3xl bg-surface-dark text-white p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-base sm:text-lg font-bold">Connect with PINGLABS</p>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-mono text-xs sm:text-sm text-[#FF7A00] hover:underline"
              >
                {siteConfig.contact.email}
              </a>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
              {siteConfig.socialLinks[0] ? (
                <a
                  href={siteConfig.socialLinks[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition w-full sm:w-auto"
                >
                  LinkedIn ↗
                </a>
              ) : null}
              <LinkButton href="/contact" className="w-full sm:w-auto">Enquire Now</LinkButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
