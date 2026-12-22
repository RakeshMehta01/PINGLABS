"use client";

import { useState } from "react";
import { SubnetPlayground } from "@/components/home/SubnetPlayground";
import { LiveLabShowcase } from "@/components/home/LiveLabShowcase";

type Mode = "subnet" | "packet";

export function InteractiveLabHub() {
  const [mode, setMode] = useState<Mode>("subnet");

  return (
    <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-[#0D0D10] p-4 sm:p-8 shadow-2xl space-y-5 sm:space-y-6">
      {/* Header Row + Switcher */}
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-4 sm:pb-5">
        <div>
          <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-white">
            Try a 5-second networking lab
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
            Slide a subnet mask or trace a live packet right here.
          </p>
        </div>

        <div className="grid grid-cols-2 w-full sm:w-auto sm:inline-flex rounded-full border border-white/15 bg-black/50 p-1">
          <button
            type="button"
            onClick={() => setMode("subnet")}
            aria-pressed={mode === "subnet"}
            className={`rounded-full px-3 py-2 text-xs font-semibold transition whitespace-nowrap text-center sm:px-4 ${
              mode === "subnet"
                ? "bg-white text-pl-black"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Subnet Playground
          </button>
          <button
            type="button"
            onClick={() => setMode("packet")}
            aria-pressed={mode === "packet"}
            className={`rounded-full px-3 py-2 text-xs font-semibold transition whitespace-nowrap text-center sm:px-4 ${
              mode === "packet"
                ? "bg-white text-pl-black"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Packet Tracer
          </button>
        </div>
      </div>

      {mode === "subnet" ? <SubnetPlayground /> : <LiveLabShowcase />}
    </div>
  );
}
