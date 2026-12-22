"use client";

import { useState, type ComponentType } from "react";
import {
  Binary,
  ChevronDown,
  Cpu,
  Globe,
  Layers,
  Network,
  Route,
  ShieldCheck,
  Wifi,
} from "lucide-react";
import type { CurriculumModule } from "@/types";

type FilterMode = "all" | "v1.1" | "v2.0";

const moduleIcons: Record<string, ComponentType<{ className?: string }>> = {
  M1: Layers,
  M2: Binary,
  M3: Route,
  M4: Network,
  M5: ShieldCheck,
  M6: Globe,
  M7: Wifi,
  M8: Cpu,
};

interface CurriculumAccordionProps {
  modules: CurriculumModule[];
}

export function CurriculumAccordion({ modules }: CurriculumAccordionProps) {
  const [filter, setFilter] = useState<FilterMode>("all");
  const [openIds, setOpenIds] = useState<string[]>(["M1"]);

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const visibleModules =
    filter === "all"
      ? modules
      : modules.filter((mod) =>
          mod.topics.some(
            (topic) =>
              topic.blueprintTag === filter || topic.blueprintTag === "both"
          )
        );

  return (
    <div className="space-y-4">
      {/* Compact Pill Filter */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: "all", label: "All (M1–M8)" },
            { id: "v1.1", label: "Core Topics" },
            { id: "v2.0", label: "v2.0 Bridge" },
          ] as const
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              aria-pressed={active}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pl-black ${
                active
                  ? "bg-pl-black text-white"
                  : "border border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-400 hover:text-pl-black"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Clean Icon Cards Accordion */}
      <div className="space-y-2.5">
        {visibleModules.map((mod) => {
          const isOpen = openIds.includes(mod.id);
          const Icon = moduleIcons[mod.id] ?? Layers;
          const displayedTopics =
            filter === "all"
              ? mod.topics
              : filter === "v1.1"
              ? mod.topics.filter(
                  (t) => t.blueprintTag === "both" || t.blueprintTag === "v1.1"
                )
              : mod.topics.filter((t) => t.blueprintTag === "v2.0");

          if (filter === "v2.0" && displayedTopics.length === 0) return null;

          return (
            <div
              key={mod.id}
              className={`overflow-hidden rounded-2xl border transition ${
                isOpen
                  ? "border-zinc-300 bg-white shadow-xs"
                  : "border-zinc-200 bg-zinc-50/70 hover:border-zinc-300"
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(mod.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-2.5 sm:gap-3 px-3.5 py-3 sm:px-5 sm:py-3.5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-pl-black"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                      isOpen
                        ? "border-[#FF7A00]/40 bg-[#FFF4EB] text-[#CC0000]"
                        : "border-zinc-200 bg-white text-zinc-700"
                    }`}
                  >
                    <Icon className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-1.5 sm:gap-2">
                      <span className="font-mono text-[11px] font-semibold text-zinc-400 shrink-0">
                        {mod.id}
                      </span>
                      <span className="text-sm sm:text-base font-bold tracking-tight text-pl-black leading-snug">
                        {mod.title}
                      </span>
                    </div>
                    <p className="hidden sm:block text-xs text-zinc-500 truncate mt-0.5">
                      {mod.summary}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="hidden sm:inline-flex font-mono text-[11px] text-zinc-400">
                    {displayedTopics.length} topics
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-zinc-400 transition-transform ${
                      isOpen ? "rotate-180 text-pl-black" : ""
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>

              {isOpen ? (
                <div className="border-t border-zinc-100 px-4 pb-4 pt-3 sm:pl-[74px] sm:pr-5">
                  <ul className="space-y-2 text-sm text-zinc-700">
                    {displayedTopics.map((topic) => (
                      <li key={topic.label} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A00]"
                          aria-hidden="true"
                        />
                        <span className="leading-snug">
                          {topic.label}
                          {topic.blueprintTag === "v2.0" ? (
                            <span className="ml-2 inline-flex rounded-full bg-[#FFF4EB] border border-[#FF7A00]/30 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#B34700]">
                              v2.0
                            </span>
                          ) : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
