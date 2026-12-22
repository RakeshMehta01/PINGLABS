const items = [
  "IPv4 & IPv6",
  "OSPF & DR/BDR",
  "VLANs & 802.1Q",
  "Spanning Tree (STP)",
  "EtherChannel",
  "Standard & Extended ACLs",
  "NAT / PAT",
  "HSRP · VRRP · GLBP",
  "DHCP & DNS",
  "SNMP & Syslog",
  "Port Security & DAI",
  "Wireless LANs",
  "QoS & VPN Basics",
  "Packet Tracer",
  "EVE-NG",
  "SDN & Automation",
];

/**
 * Auto-scrolling horizontal ticker showcasing actual protocols & tools taught.
 * (Honest alternative to unverified company/hiring-partner logo strips.)
 */
export function TechTicker() {
  const repeated = [...items, ...items];

  return (
    <section
      aria-label="Core networking technologies covered"
      className="overflow-hidden border-b border-zinc-200 bg-zinc-50 py-3 sm:py-4"
    >
      <div className="pl-marquee-track items-center gap-5 sm:gap-8">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-5 sm:gap-8 whitespace-nowrap"
          >
            <span className="font-mono text-[11px] sm:text-sm font-semibold tracking-wide text-zinc-700">
              {label}
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#FF7A00]"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
