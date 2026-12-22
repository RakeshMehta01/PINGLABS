"use client";

import { useState } from "react";

type ScenarioId = "vlan" | "ospf" | "acl";

interface Scenario {
  id: ScenarioId;
  label: string;
  tag: string;
  summary: string;
  prompt: string;
  command: string;
  output: string[];
  activePath: "trunk" | "ospf" | "acl";
  statusColor: string;
  statusText: string;
}

const scenarios: Scenario[] = [
  {
    id: "vlan",
    label: "802.1Q Trunk",
    tag: "M4 · Switching",
    summary:
      "Tag frames across switch uplinks so VLAN 10 users reach their gateway without leaking into guest traffic.",
    prompt: "SW-CORE-01#",
    command: "show interfaces trunk",
    output: [
      "Port        Mode         Encapsulation  Status        Native vlan",
      "Gi0/1       on           802.1q         trunking      1",
      "",
      "Port        Vlans allowed and active in management domain",
      "Gi0/1       10,20,99",
    ],
    activePath: "trunk",
    statusColor: "#FF7A00",
    statusText: "TAGGED · VLAN 10",
  },
  {
    id: "ospf",
    label: "OSPF Route",
    tag: "M3 · Routing",
    summary:
      "Trace longest-prefix selection and neighbor adjacency inside Area 0 when choosing the primary forwarding path.",
    prompt: "R1-EDGE#",
    command: "show ip route ospf",
    output: [
      "O    10.20.0.0/24 [110/2] via 172.16.12.2, 00:14:22, Gi0/0",
      "O    10.30.0.0/24 [110/3] via 172.16.12.2, 00:14:22, Gi0/0",
      "",
      "Admin distance: 110 · Metric cost: 2 · Next-hop: R2-CORE",
    ],
    activePath: "ospf",
    statusColor: "#22C55E",
    statusText: "ADJACENT · FULL",
  },
  {
    id: "acl",
    label: "ACL Filter",
    tag: "M5 · ACLs & Security",
    summary:
      "Evaluate top-down match rules to stop unauthorized lateral traffic before it ever reaches the server subnet.",
    prompt: "R2-CORE#",
    command: "show access-lists BLOCK-GUEST",
    output: [
      "Extended IP access list BLOCK-GUEST",
      "  10 deny ip 192.168.50.0 0.0.0.255 10.30.0.0 0.0.0.255 (18 matches)",
      "  20 permit ip any any (142 matches)",
    ],
    activePath: "acl",
    statusColor: "#FF4D4D",
    statusText: "DROPPED · RULE 10",
  },
];

export function LiveLabShowcase() {
  const [activeId, setActiveId] = useState<ScenarioId>("ospf");
  const active = scenarios.find((s) => s.id === activeId) ?? scenarios[0]!;

  return (
    <div className="rounded-xl sm:rounded-2xl border border-white/10 bg-[#0B0B0E] overflow-hidden">
      {/* Terminal Window Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#141418] px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#FF4D4D] shrink-0" aria-hidden="true" />
          <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#FF7A00] shrink-0" aria-hidden="true" />
          <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-zinc-600 shrink-0" aria-hidden="true" />
          <span className="ml-1.5 font-mono text-[11px] sm:text-xs text-zinc-400 truncate">
            eve-ng-lab / topology
          </span>
        </div>
        <span
          className="font-mono text-[10px] sm:text-xs font-medium px-2 py-0.5 rounded border border-white/10 bg-black/50 shrink-0"
          style={{ color: active.statusColor }}
        >
          {active.statusText}
        </span>
      </div>

      {/* Scenario Switcher */}
      <div className="grid grid-cols-3 border-b border-white/10 bg-[#0B0B0E]">
        {scenarios.map((scenario) => {
          const isActive = scenario.id === activeId;
          return (
            <button
              key={scenario.id}
              type="button"
              onClick={() => setActiveId(scenario.id)}
              aria-pressed={isActive}
              className={`px-3 py-2.5 text-left transition border-b-2 focus-visible:outline-none focus-visible:bg-white/5 ${
                isActive
                  ? "border-[#FF7A00] bg-white/[0.04] text-white"
                  : "border-transparent text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <span className="block font-mono text-[11px] text-zinc-500">
                {scenario.tag.split(" · ")[0]}
              </span>
              <span className="block text-xs font-semibold truncate">
                {scenario.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive SVG Topology */}
      <div className="relative border-b border-white/10 px-2.5 py-4 sm:px-4 sm:py-5 bg-[#09090B]">
        <svg
          viewBox="0 0 460 148"
          className="w-full h-auto"
          role="img"
          aria-label={`Interactive lab topology showing ${active.label}`}
        >
          {/* Base Links */}
          <line x1="76" y1="42" x2="184" y2="74" stroke="#27272A" strokeWidth="2" />
          <line x1="76" y1="106" x2="184" y2="74" stroke="#27272A" strokeWidth="2" />
          <line x1="224" y1="74" x2="310" y2="74" stroke="#27272A" strokeWidth="2" />
          <line x1="350" y1="74" x2="404" y2="42" stroke="#27272A" strokeWidth="2" />
          <line x1="350" y1="74" x2="404" y2="106" stroke="#27272A" strokeWidth="2" />

          {/* Active Animated Packet Paths */}
          {active.activePath === "trunk" ? (
            <>
              <line
                x1="76"
                y1="42"
                x2="184"
                y2="74"
                stroke="#FF7A00"
                strokeWidth="2.5"
                className="pl-packet-dash"
              />
              <line
                x1="224"
                y1="74"
                x2="310"
                y2="74"
                stroke="#FF7A00"
                strokeWidth="2.5"
                className="pl-packet-dash"
              />
            </>
          ) : null}

          {active.activePath === "ospf" ? (
            <>
              <line
                x1="224"
                y1="74"
                x2="310"
                y2="74"
                stroke="#22C55E"
                strokeWidth="2.5"
                className="pl-packet-dash"
              />
              <line
                x1="350"
                y1="74"
                x2="404"
                y2="42"
                stroke="#22C55E"
                strokeWidth="2.5"
                className="pl-packet-dash"
              />
            </>
          ) : null}

          {active.activePath === "acl" ? (
            <>
              <line
                x1="76"
                y1="106"
                x2="184"
                y2="74"
                stroke="#FF4D4D"
                strokeWidth="2.5"
                className="pl-packet-dash"
              />
              <line
                x1="224"
                y1="74"
                x2="268"
                y2="74"
                stroke="#FF4D4D"
                strokeWidth="2.5"
                className="pl-packet-dash"
              />
              <g transform="translate(268 74)">
                <circle r="10" fill="#18181B" stroke="#FF4D4D" strokeWidth="2" />
                <path d="M-4 -4 L4 4 M4 -4 L-4 4" stroke="#FF4D4D" strokeWidth="2" />
              </g>
            </>
          ) : null}

          {/* Link Labels */}
          <text x="115" y="45" fill="#71717A" fontSize="9" fontFamily="monospace">
            VLAN 10
          </text>
          <text x="108" y="109" fill="#71717A" fontSize="9" fontFamily="monospace">
            GUEST 50
          </text>
          <text x="242" y="61" fill="#A1A1AA" fontSize="9" fontFamily="monospace">
            {active.activePath === "ospf" ? "AREA 0" : active.activePath === "trunk" ? "802.1Q" : "ACL IN"}
          </text>

          {/* Nodes */}
          <g transform="translate(46 42)">
            <rect x="-28" y="-15" width="56" height="30" rx="3" fill="#18181B" stroke="#3F3F46" />
            <text textAnchor="middle" y="3" fill="#FAFAFA" fontSize="9" fontFamily="monospace">
              PC-USER
            </text>
          </g>
          <g transform="translate(46 106)">
            <rect x="-28" y="-15" width="56" height="30" rx="3" fill="#18181B" stroke={active.activePath === "acl" ? "#FF4D4D" : "#3F3F46"} />
            <text textAnchor="middle" y="3" fill="#FAFAFA" fontSize="9" fontFamily="monospace">
              PC-GUEST
            </text>
          </g>
          <g transform="translate(204 74)">
            <rect x="-24" y="-18" width="48" height="36" rx="3" fill="#18181B" stroke={active.activePath === "trunk" ? "#FF7A00" : "#52525B"} strokeWidth="1.5" />
            <text textAnchor="middle" y="1" fill="#FAFAFA" fontSize="9" fontWeight="600" fontFamily="monospace">
              SW1
            </text>
            <text textAnchor="middle" y="11" fill="#71717A" fontSize="8" fontFamily="monospace">
              L2/L3
            </text>
          </g>
          <g transform="translate(330 74)">
            <rect x="-24" y="-18" width="48" height="36" rx="3" fill="#18181B" stroke={active.activePath === "ospf" ? "#22C55E" : "#52525B"} strokeWidth="1.5" />
            <text textAnchor="middle" y="1" fill="#FAFAFA" fontSize="9" fontWeight="600" fontFamily="monospace">
              R2
            </text>
            <text textAnchor="middle" y="11" fill="#71717A" fontSize="8" fontFamily="monospace">
              CORE
            </text>
          </g>
          <g transform="translate(414 42)">
            <rect x="-28" y="-15" width="56" height="30" rx="3" fill="#18181B" stroke="#3F3F46" />
            <text textAnchor="middle" y="3" fill="#FAFAFA" fontSize="9" fontFamily="monospace">
              SRV-10
            </text>
          </g>
          <g transform="translate(414 106)">
            <rect x="-28" y="-15" width="56" height="30" rx="3" fill="#18181B" stroke="#3F3F46" />
            <text textAnchor="middle" y="3" fill="#FAFAFA" fontSize="9" fontFamily="monospace">
              WAN-ISP
            </text>
          </g>
        </svg>
      </div>

      {/* CLI Output */}
      <div className="px-3.5 py-3.5 sm:px-4 sm:py-4 font-mono text-[11px] sm:text-xs leading-relaxed space-y-1.5 bg-[#0C0C0F]">
        <p className="text-zinc-200">
          <span className="text-[#FF7A00]">{active.prompt}</span>{" "}
          <span>{active.command}</span>
        </p>
        <div className="overflow-x-auto text-zinc-400 pt-1">
          {active.output.map((line, i) => (
            <div key={i} className="whitespace-pre">
              {line || "\u00A0"}
            </div>
          ))}
        </div>
        <p className="border-t border-white/10 pt-3 font-sans text-xs text-zinc-400 leading-relaxed">
          {active.summary}
        </p>
      </div>
    </div>
  );
}
