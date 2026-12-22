"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
  displayLabel?: string;
}

interface SelectDropdownProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  compact?: boolean;
  className?: string;
  menuWidthClass?: string;
}

export function SelectDropdown({
  id,
  label,
  value,
  onChange,
  options,
  placeholder = "Select an option…",
  searchable = false,
  searchPlaceholder = "Search…",
  compact = false,
  className = "",
  menuWidthClass = "w-full",
}: SelectDropdownProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const generatedId = useId();
  const controlId = id ?? generatedId;

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setQuery("");
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    if (searchable) {
      requestAnimationFrame(() => searchRef.current?.focus());
    }

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, searchable]);

  const filteredOptions = query.trim()
    ? options.filter((opt) =>
        `${opt.label} ${opt.value}`
          .toLowerCase()
          .includes(query.trim().toLowerCase())
      )
    : options;

  return (
    <div ref={rootRef} className={`relative w-full min-w-0 ${className}`}>
      <button
        id={controlId}
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={
          compact
            ? "flex h-full min-h-[44px] w-full items-center justify-between gap-1.5 rounded-l-xl px-3 text-left font-mono text-xs sm:text-sm font-medium text-pl-black hover:bg-zinc-50 focus:outline-none"
            : "flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-left text-sm text-pl-black transition hover:border-zinc-300 focus:border-pl-black focus:bg-white focus:outline-none"
        }
      >
        <span
          className={`truncate ${
            selectedOption ? "text-pl-black" : "text-zinc-400"
          }`}
        >
          {selectedOption
            ? selectedOption.displayLabel ?? selectedOption.label
            : placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform ${
            open ? "rotate-180 text-pl-black" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="listbox"
          aria-labelledby={controlId}
          className={`absolute left-0 top-[calc(100%+6px)] z-30 ${menuWidthClass} max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl shadow-black/10`}
        >
          {searchable ? (
            <div className="flex items-center gap-2 border-b border-zinc-100 px-3 py-2.5">
              <Search className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full bg-transparent text-xs sm:text-sm text-pl-black placeholder:text-zinc-400 focus:outline-none"
              />
            </div>
          ) : null}

          <div className="max-h-56 overflow-y-auto p-1.5 space-y-0.5">
            {filteredOptions.length === 0 ? (
              <p className="px-3 py-2.5 text-xs text-zinc-400">
                No matching option
              </p>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={`${opt.value}-${opt.label}`}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                      setQuery("");
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs sm:text-sm transition ${
                      isSelected
                        ? "bg-zinc-100 font-semibold text-pl-black"
                        : "text-zinc-700 hover:bg-zinc-50 hover:text-pl-black"
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected ? (
                      <Check
                        className="h-4 w-4 shrink-0 text-[#CC0000]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                );
              })
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
