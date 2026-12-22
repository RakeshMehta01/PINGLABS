import {
  Briefcase,
  Building2,
  Cloud,
  Cpu,
  Globe,
  Landmark,
  Network,
  Radio,
  Server,
  Shield,
} from "lucide-react";

const sectors = [
  { label: "Enterprise IT", icon: Building2 },
  { label: "Telecom & ISPs", icon: Radio },
  { label: "Data Centers", icon: Server },
  { label: "Cloud & SaaS Ops", icon: Cloud },
  { label: "Security Operations", icon: Shield },
  { label: "Banking & FinTech IT", icon: Landmark },
  { label: "Managed Service Providers", icon: Network },
  { label: "IT Consulting", icon: Briefcase },
  { label: "Global Remote Teams", icon: Globe },
  { label: "Hardware & Infra Labs", icon: Cpu },
];

/**
 * Auto-scrolling industry-environment carousel ("Where CCNA skills are used").
 * Uses sector icons rather than third-party company logos (no implied endorsements
 * or unauthorized trademark usage).
 */
export function IndustryCarousel() {
  const repeated = [...sectors, ...sectors];

  return (
    <section
      aria-label="Where CCNA skills are used"
      className="border-t border-zinc-200 bg-zinc-50 py-10 sm:py-14 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-6 sm:mb-8 space-y-1">
        <p className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-pl-orange-accessible">
          Industry Relevance
        </p>
        <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-pl-black">
          Where CCNA skills are used
        </h2>
      </div>

      <div className="pl-marquee-track items-center gap-3 sm:gap-4">
        {repeated.map((sector, idx) => {
          const Icon = sector.icon;
          return (
            <div
              key={`${sector.label}-${idx}`}
              className="flex items-center gap-2.5 sm:gap-3 rounded-xl sm:rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 sm:px-5 sm:py-3.5 whitespace-nowrap shadow-xs"
            >
              <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg sm:rounded-xl bg-zinc-100 text-[#CC0000]">
                <Icon className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-pl-black">
                {sector.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
