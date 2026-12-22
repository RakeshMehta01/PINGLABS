"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUpRight, RotateCcw, Sparkles } from "lucide-react";
import { quizSets } from "@/data/quizSets";

const STORAGE_KEY = "pinglabs_seen_quiz_sets";
const ROUND_SIZE = 3;

const confettiParticles = [
  { tx: "-145px", ty: "-95px", rot: "210deg", color: "#FF7A00", w: 8, h: 5, delay: "0s" },
  { tx: "-115px", ty: "-135px", rot: "-190deg", color: "#FFFFFF", w: 6, h: 6, delay: "0.04s" },
  { tx: "-65px", ty: "-150px", rot: "160deg", color: "#FF4D4D", w: 9, h: 5, delay: "0.02s" },
  { tx: "-15px", ty: "-160px", rot: "-240deg", color: "#FACC15", w: 7, h: 4, delay: "0.06s" },
  { tx: "45px", ty: "-155px", rot: "200deg", color: "#22C55E", w: 8, h: 5, delay: "0.03s" },
  { tx: "95px", ty: "-140px", rot: "-170deg", color: "#FF7A00", w: 6, h: 6, delay: "0.05s" },
  { tx: "140px", ty: "-105px", rot: "230deg", color: "#FFFFFF", w: 9, h: 5, delay: "0.01s" },
  { tx: "165px", ty: "-50px", rot: "-210deg", color: "#FF4D4D", w: 7, h: 4, delay: "0.04s" },
  { tx: "-165px", ty: "-40px", rot: "180deg", color: "#22C55E", w: 7, h: 5, delay: "0.05s" },
  { tx: "-135px", ty: "35px", rot: "-220deg", color: "#FACC15", w: 6, h: 6, delay: "0.07s" },
  { tx: "135px", ty: "40px", rot: "190deg", color: "#FF7A00", w: 8, h: 4, delay: "0.06s" },
  { tx: "155px", ty: "8px", rot: "-150deg", color: "#FACC15", w: 6, h: 6, delay: "0.02s" },
  { tx: "-90px", ty: "-90px", rot: "300deg", color: "#FF9E44", w: 7, h: 4, delay: "0.08s" },
  { tx: "85px", ty: "-85px", rot: "-280deg", color: "#4ADE80", w: 7, h: 4, delay: "0.09s" },
  { tx: "0px", ty: "-130px", rot: "260deg", color: "#FF4D4D", w: 5, h: 9, delay: "0.03s" },
  { tx: "-40px", ty: "-110px", rot: "-140deg", color: "#FFFFFF", w: 5, h: 8, delay: "0.06s" },
  { tx: "45px", ty: "-115px", rot: "220deg", color: "#FF7A00", w: 5, h: 8, delay: "0.04s" },
  { tx: "-150px", ty: "10px", rot: "-200deg", color: "#FF4D4D", w: 8, h: 4, delay: "0.08s" },
];

function readSeenSets(): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((n): n is number => typeof n === "number" && n >= 0 && n < quizSets.length);
    }
  } catch {
    // ignore storage restrictions
  }
  return [];
}

function saveSeenSets(seen: number[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seen));
  } catch {
    // ignore storage restrictions
  }
}

function pickNextSetIndex(currentIdx: number, seen: number[]): { nextIdx: number; nextSeen: number[] } {
  const unseen = quizSets
    .map((_, idx) => idx)
    .filter((idx) => idx !== currentIdx && !seen.includes(idx));

  if (unseen.length > 0) {
    const nextIdx = unseen[Math.floor(Math.random() * unseen.length)] ?? 0;
    return { nextIdx, nextSeen: [...seen, nextIdx] };
  }

  // All 30 sets seen — start a fresh cycle excluding the current set
  const resetPool = quizSets.map((_, idx) => idx).filter((idx) => idx !== currentIdx);
  const nextIdx = resetPool[Math.floor(Math.random() * resetPool.length)] ?? 0;
  return { nextIdx, nextSeen: [nextIdx] };
}

export function QuickCcnaQuiz() {
  // Deterministic initial set for clean SSR hydration; picks a fresh unseen set right after mount
  const [setIndex, setSetIndex] = useState(0);
  const [seenSets, setSeenSets] = useState<number[]>([0]);
  const [roundStep, setRoundStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [roundCorrect, setRoundCorrect] = useState(0);
  const [roundResults, setRoundResults] = useState<(boolean | null)[]>([null, null, null]);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const stored = readSeenSets();
    const { nextIdx, nextSeen } = pickNextSetIndex(stored[stored.length - 1] ?? -1, stored);
    setSetIndex(nextIdx);
    setSeenSets(nextSeen);
    saveSeenSets(nextSeen);
  }, []);

  const currentSet = quizSets[setIndex] ?? quizSets[0]!;
  const current = currentSet.questions[roundStep] ?? currentSet.questions[0];
  const perfectScore = roundCorrect === ROUND_SIZE;
  const formattedSetNo = String(currentSet.setNumber).padStart(2, "0");

  const choose = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const isRight = idx === current.correctIndex;
    setRoundResults((prev) =>
      prev.map((val, i) => (i === roundStep ? isRight : val))
    );
    if (isRight) {
      setRoundCorrect((c) => c + 1);
    }
  };

  const advance = () => {
    if (roundStep + 1 >= ROUND_SIZE) {
      setShowResult(true);
      return;
    }
    setSelected(null);
    setRoundStep((s) => s + 1);
  };

  const startNewSet = () => {
    const { nextIdx, nextSeen } = pickNextSetIndex(setIndex, seenSets);
    setSetIndex(nextIdx);
    setSeenSets(nextSeen);
    saveSeenSets(nextSeen);
    setSelected(null);
    setRoundStep(0);
    setRoundCorrect(0);
    setRoundResults([null, null, null]);
    setShowResult(false);
  };

  return (
    <div className="relative rounded-2xl sm:rounded-3xl bg-surface-dark text-white p-5 sm:p-8 flex flex-col justify-between h-[460px] sm:h-[390px] overflow-hidden ring-1 ring-[#FF7A00]/35 shadow-xl shadow-black/15">
      <div
        className="pointer-events-none absolute -top-16 -left-16 h-52 w-52 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #FF7A00, transparent 70%)" }}
        aria-hidden="true"
      />

      {/* Header with Set Number (stays on one clean row even at 360px) */}
      <div className="relative flex items-center justify-between gap-2 pb-3.5 sm:pb-4 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#FF7A00]/50 bg-[#FF7A00]/15 px-2.5 py-1 sm:px-3 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#FFB36B] whitespace-nowrap">
            <span
              className="pl-quiz-dot h-2 w-2 rounded-full bg-[#FF7A00] shrink-0"
              aria-hidden="true"
            />
            Quick CCNA
          </span>
          <span className="rounded-full border border-white/15 bg-white/5 px-2 py-1 sm:px-2.5 font-mono text-[11px] sm:text-xs font-semibold text-zinc-200 tabular-nums whitespace-nowrap">
            Set {formattedSetNo}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-[11px] sm:text-xs text-zinc-300 tabular-nums">
            {showResult
              ? `${roundCorrect}/${ROUND_SIZE}`
              : `Q${roundStep + 1}/${ROUND_SIZE}`}
          </span>
          <button
            type="button"
            onClick={startNewSet}
            title="New random set"
            aria-label="Load a different random question set"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-zinc-300 hover:border-white/50 hover:text-white transition"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {showResult ? (
        <div className="relative flex-1 flex flex-col items-center justify-center text-center space-y-5 pl-celebrate-pop">
          {perfectScore ? (
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
              aria-hidden="true"
            >
              {confettiParticles.map((p, idx) => (
                <span
                  key={idx}
                  className="pl-confetti-piece absolute rounded-[2px]"
                  style={
                    {
                      width: `${p.w}px`,
                      height: `${p.h}px`,
                      backgroundColor: p.color,
                      animationDelay: p.delay,
                      "--tx": p.tx,
                      "--ty": p.ty,
                      "--rot": p.rot,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          ) : null}

          <div className="relative flex h-16 w-16 items-center justify-center">
            {perfectScore ? (
              <>
                <span
                  className="pl-ring-pulse absolute inset-0 rounded-full border-2 border-[#FF7A00]"
                  aria-hidden="true"
                />
                <span
                  className="pl-ring-pulse absolute inset-0 rounded-full border border-[#FF4D4D]"
                  style={{ animationDelay: "0.45s" }}
                  aria-hidden="true"
                />
              </>
            ) : null}
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-full ${
                perfectScore
                  ? "bg-gradient-to-br from-[#FF7A00] to-[#CC0000] text-white shadow-lg shadow-[#FF7A00]/30"
                  : "border border-white/20 bg-white/10 text-[#FF7A00]"
              }`}
            >
              {perfectScore ? (
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6L9 17l-5-5" className="pl-check-draw" />
                </svg>
              ) : (
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              )}
            </div>
          </div>

          <div className="relative space-y-1.5 max-w-sm">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FF7A00]">
              Set {formattedSetNo} · {roundCorrect} / {ROUND_SIZE} correct
            </p>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug">
              {perfectScore
                ? "Interested in more practical learning?"
                : "Learn CCNA the easy way."}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400">
              {perfectScore
                ? "All three right. Take it further with 40 live lab hours."
                : "Build every concept step by step in simple English."}
            </p>
          </div>

          <div className="relative flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/contact"
              className="pl-cta-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:shadow-md"
            >
              Enroll Now
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={startNewSet}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:border-white/50 hover:bg-white/10 transition"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Try Again
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="relative flex h-[60px] sm:h-[72px] items-center shrink-0">
            <p className="text-sm sm:text-lg font-semibold leading-snug text-white line-clamp-2">
              {current.prompt}
            </p>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5 shrink-0">
            {current.options.map((opt, idx) => {
              const isPicked = selected === idx;
              const isCorrect = idx === current.correctIndex;
              let classes =
                "border-white/15 bg-white/[0.05] text-zinc-100 hover:border-[#FF7A00]/70 hover:bg-white/10";

              if (selected !== null) {
                if (isCorrect) {
                  classes = "border-emerald-400 bg-emerald-500/20 text-white";
                } else if (isPicked) {
                  classes = "border-[#FF4D4D] bg-[#FF4D4D]/20 text-white";
                } else {
                  classes = "border-white/10 bg-white/[0.02] text-zinc-500";
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => choose(idx)}
                  disabled={selected !== null}
                  className={`h-10 sm:h-12 rounded-xl border px-3.5 text-left text-xs sm:text-sm font-semibold truncate transition ${classes}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="relative pt-3 sm:pt-4 border-t border-white/10 h-[84px] sm:h-[92px] flex flex-col justify-between shrink-0">
            {selected !== null ? (
              <>
                <p className="text-xs leading-relaxed text-zinc-200 line-clamp-2">
                  {current.explanation}
                </p>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5" aria-label="Round progress">
                    {roundResults.map((res, i) => (
                      <span
                        key={i}
                        className={`h-1.5 rounded-full transition-all ${
                          res === true
                            ? "w-6 bg-emerald-400"
                            : res === false
                            ? "w-6 bg-[#FF4D4D]"
                            : i === roundStep
                            ? "w-6 bg-[#FF7A00]"
                            : "w-4 bg-white/15"
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={advance}
                    className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-pl-black hover:bg-zinc-200 transition whitespace-nowrap"
                  >
                    {roundStep + 1 >= ROUND_SIZE
                      ? "See Result →"
                      : "Next Question →"}
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm font-medium text-zinc-200">
                    Can you go <span className="text-[#FF7A00] font-semibold">3 for 3</span>? Beat this set!
                  </p>
                  <span className="hidden sm:inline-flex font-mono text-[11px] text-zinc-400 whitespace-nowrap">
                    {seenSets.length} {seenSets.length === 1 ? "set" : "sets"} tried
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5" aria-label="Round progress">
                    {roundResults.map((res, i) => (
                      <span
                        key={i}
                        className={`h-1.5 rounded-full transition-all ${
                          res === true
                            ? "w-6 bg-emerald-400"
                            : res === false
                            ? "w-6 bg-[#FF4D4D]"
                            : i === roundStep
                            ? "w-6 bg-[#FF7A00]"
                            : "w-4 bg-white/15"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 whitespace-nowrap">
                    Instant answer check
                  </span>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
