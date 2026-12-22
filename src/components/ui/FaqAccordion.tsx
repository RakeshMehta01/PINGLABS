"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { CourseFaq } from "@/types";

interface FaqAccordionProps {
  items: CourseFaq[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-zinc-200 divide-y divide-zinc-200">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-5 text-left transition hover:text-pl-red-accessible focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pl-black"
            >
              <span className="text-base font-semibold tracking-tight text-pl-black">
                {item.question}
              </span>
              <Plus
                className={`h-5 w-5 shrink-0 text-zinc-500 transition-transform ${
                  isOpen ? "rotate-45 text-pl-red-accessible" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen ? (
              <div className="pb-5 pr-8 text-sm sm:text-[15px] leading-relaxed text-zinc-600 max-w-2xl">
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
