"use client";

import { useMemo, useState } from "react";

interface SubnetResult {
  valid: boolean;
  network: string;
  broadcast: string;
  firstHost: string;
  lastHost: string;
  mask: string;
  usableHosts: number;
  hostBits: number;
  binaryOctets: string[];
}

const presets = [
  { label: "Home LAN", ip: "192.168.1.42", cidr: 24 },
  { label: "Office Dept", ip: "10.20.30.70", cidr: 26 },
  { label: "Branch Subnet", ip: "172.16.8.19", cidr: 28 },
  { label: "Point-to-Point", ip: "192.168.99.2", cidr: 30 },
];

function parseIp(ip: string): number | null {
  const parts = ip.trim().split(".");
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const num = Number(part);
    if (num < 0 || num > 255) return null;
    value = (value << 8) | num;
  }
  return value >>> 0;
}

function intToIp(value: number): string {
  return [
    (value >>> 24) & 255,
    (value >>> 16) & 255,
    (value >>> 8) & 255,
    value & 255,
  ].join(".");
}

function computeSubnet(ipStr: string, cidr: number): SubnetResult {
  const ipInt = parseIp(ipStr);
  if (ipInt === null) {
    return {
      valid: false,
      network: "—",
      broadcast: "—",
      firstHost: "—",
      lastHost: "—",
      mask: "—",
      usableHosts: 0,
      hostBits: 32 - cidr,
      binaryOctets: [],
    };
  }

  const maskInt = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0;
  const networkInt = (ipInt & maskInt) >>> 0;
  const broadcastInt = (networkInt | (~maskInt >>> 0)) >>> 0;
  const hostBits = 32 - cidr;
  const totalAddrs = 2 ** hostBits;
  const usableHosts = hostBits >= 2 ? totalAddrs - 2 : hostBits === 1 ? 2 : 1;
  const firstHostInt = hostBits >= 2 ? (networkInt + 1) >>> 0 : networkInt;
  const lastHostInt = hostBits >= 2 ? (broadcastInt - 1) >>> 0 : broadcastInt;

  const binaryOctets = [
    (ipInt >>> 24) & 255,
    (ipInt >>> 16) & 255,
    (ipInt >>> 8) & 255,
    ipInt & 255,
  ].map((n) => n.toString(2).padStart(8, "0"));

  return {
    valid: true,
    network: intToIp(networkInt),
    broadcast: intToIp(broadcastInt),
    firstHost: intToIp(firstHostInt),
    lastHost: intToIp(lastHostInt),
    mask: intToIp(maskInt),
    usableHosts,
    hostBits,
    binaryOctets,
  };
}

export function SubnetPlayground() {
  const [ip, setIp] = useState("10.20.30.70");
  const [cidr, setCidr] = useState(26);

  const result = useMemo(() => computeSubnet(ip, cidr), [ip, cidr]);

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Controls — Mobile-First Grid */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 sm:items-end w-full lg:w-auto lg:min-w-[400px]">
          <div className="sm:col-span-5">
            <label
              htmlFor="subnet-ip"
              className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
            >
              IPv4 Address
            </label>
            <input
              id="subnet-ip"
              type="text"
              inputMode="decimal"
              value={ip}
              onChange={(e) => setIp(e.target.value)}
              placeholder="192.168.1.10"
              className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-[#FF7A00] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-7">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              <label htmlFor="subnet-cidr">Prefix Length</label>
              <span className="text-[#FF7A00] font-semibold">/{cidr}</span>
            </div>
            <input
              id="subnet-cidr"
              type="range"
              min={8}
              max={30}
              value={cidr}
              onChange={(e) => setCidr(Number(e.target.value))}
              className="w-full h-9 accent-[#FF7A00] cursor-pointer"
            />
          </div>
        </div>

        {/* Presets */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
          {presets.map((p) => {
            const active = ip === p.ip && cidr === p.cidr;
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setIp(p.ip);
                  setCidr(p.cidr);
                }}
                className={`rounded-full border px-2.5 py-1.5 text-[11px] sm:text-xs sm:px-3 font-medium transition text-center whitespace-nowrap ${
                  active
                    ? "border-[#FF7A00] bg-[#FF7A00] text-black font-semibold"
                    : "border-white/15 bg-white/5 text-zinc-300 hover:border-white/40 hover:text-white"
                }`}
              >
                {p.label} /{p.cidr}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live 32-Bit Network / Host Visual Bar */}
      {result.valid ? (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-mono">
            <span className="text-[#FF7A00]">
              Network bits: {cidr}
            </span>
            <span className="text-zinc-400">
              Host bits: {result.hostBits} (
              <strong className="text-white">
                {result.usableHosts.toLocaleString("en-US")} usable
              </strong>
              )
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
            {result.binaryOctets.map((octet, octIdx) => (
              <div key={octIdx} className="grid grid-cols-8 gap-0.5">
                {octet.split("").map((bit, bitIdx) => {
                  const globalBit = octIdx * 8 + bitIdx;
                  const isNetwork = globalBit < cidr;
                  return (
                    <span
                      key={bitIdx}
                      className={`flex h-6 sm:h-7 items-center justify-center rounded-[3px] font-mono text-[10px] sm:text-[11px] font-semibold transition-colors ${
                        isNetwork
                          ? "bg-[#FF7A00]/25 text-[#FFB36B] border border-[#FF7A00]/45"
                          : "bg-white/[0.04] text-zinc-400 border border-white/10"
                      }`}
                    >
                      {bit}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="rounded-xl border border-[#FF4D4D]/40 bg-[#FF4D4D]/10 px-4 py-3 text-xs font-medium text-[#FFB4B4]">
          Enter a valid IPv4 address (e.g. 192.168.1.42) to visualize the subnet.
        </p>
      )}

      {/* Live Output Grid (Balanced 2-col + full-width Network ID highlight on mobile) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
        {[
          { label: "Network ID", value: result.network, accent: true },
          { label: "Subnet Mask", value: result.mask },
          { label: "First Usable", value: result.firstHost },
          { label: "Last Usable", value: result.lastHost },
          { label: "Broadcast", value: result.broadcast },
        ].map((item) => (
          <div
            key={item.label}
            className={`rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 sm:px-4 sm:py-3 ${
              item.accent ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-500">
              {item.label}
            </p>
            <p
              className={`mt-0.5 sm:mt-1 font-mono text-xs sm:text-sm lg:text-base font-semibold tabular-nums truncate ${
                item.accent ? "text-[#FF7A00]" : "text-white"
              }`}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
