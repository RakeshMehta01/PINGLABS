"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, Lock } from "lucide-react";
import {
  backgroundOptions,
  countryCallingCodes,
  countryOptions,
  enquirySchema,
  getCallingCodeForCountry,
  getCountryForCallingCode,
} from "@/lib/validation/enquiry";
import { activeCourses } from "@/data/courses";
import { Button } from "@/components/ui/Button";
import { SelectDropdown } from "@/components/ui/SelectDropdown";
import type { BatchPreference } from "@/types";

type FieldErrors = Partial<Record<string, string>>;

const inputClass =
  "w-full min-h-[44px] rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-pl-black placeholder:text-zinc-400 transition focus:border-pl-black focus:bg-white focus:outline-none";

const labelClass = "mb-1.5 block text-xs sm:text-sm font-medium text-zinc-800";

const countrySelectOptions = countryOptions.map((item) => ({
  value: item.code,
  label: item.name,
}));

const callingCodeSelectOptions = [
  ...countryCallingCodes.map((item) => ({
    value: item.code,
    label: item.label,
    displayLabel: item.code,
  })),
  {
    value: "OTHER",
    label: "Other (enter code)",
    displayLabel: "Other",
  },
];

const courseSelectOptions = activeCourses.map((course) => ({
  value: course.slug,
  label: `${course.title} (${course.examCode})`,
}));

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const initialBatchParam = searchParams.get("batch");
  const initialBatch: BatchPreference =
    initialBatchParam === "weekend" ? "weekend" : "weekday";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("IN");
  const [countryCode, setCountryCode] = useState("+91");
  const [customCountryCode, setCustomCountryCode] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [background, setBackground] = useState("");
  const [preferredBatch, setPreferredBatch] =
    useState<BatchPreference>(initialBatch);
  const [courseInterest, setCourseInterest] = useState("ccna");
  const [message, setMessage] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialBatchParam === "weekend" || initialBatchParam === "weekday") {
      setPreferredBatch(initialBatchParam);
    }
  }, [initialBatchParam]);

  const handleCountryChange = (iso: string) => {
    setCountry(iso);
    const nextCode = getCallingCodeForCountry(iso);
    setCountryCode(nextCode);
    if (nextCode !== "OTHER") setCustomCountryCode("");
  };

  const handleCallingCodeChange = (code: string) => {
    setCountryCode(code);
    if (code !== "OTHER") setCustomCountryCode("");
    setCountry((prevCountry) => getCountryForCallingCode(code, prevCountry));
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setCountry("IN");
    setCountryCode("+91");
    setCustomCountryCode("");
    setPhoneNumber("");
    setBackground("");
    setPreferredBatch(initialBatch);
    setCourseInterest("ccna");
    setMessage("");
    setConsentAccepted(false);
    setWebsite("");
    setErrors({});
    setSubmitError(null);
    setSubmittedRef(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    setErrors({});
    setSubmitError(null);

    const resolvedCountryCode =
      countryCode === "OTHER" ? customCountryCode.trim() : countryCode;

    const payload = {
      fullName,
      email,
      countryCode: resolvedCountryCode,
      phoneNumber,
      country,
      background,
      preferredBatch,
      courseInterest,
      message: message.trim() ? message : undefined,
      consentAccepted,
      sourcePage: "/contact",
      website,
    };

    const result = enquirySchema.safeParse(payload);

    if (!result.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        referenceId?: string;
        message?: string;
        errors?: FieldErrors;
      } | null;

      if (!response.ok || !data?.ok || !data.referenceId) {
        if (data?.errors) {
          setErrors(data.errors);
        }
        setSubmitError(
          data?.message ??
            "Could not submit your enquiry right now. Please try again or email info@pinglabs.com."
        );
        return;
      }

      setSubmittedRef(data.referenceId);
    } catch {
      setSubmitError(
        "Network error while sending your enquiry. Please check your connection or email info@pinglabs.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-2xl sm:rounded-3xl border border-[#BBF7D0] bg-[#F0FDF4] p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#166534]"
            aria-hidden="true"
          />
          <div className="space-y-1.5">
            <h2 className="text-lg sm:text-xl font-bold text-pl-black">
              Enquiry received
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-zinc-700">
              Thank you for reaching out. Your reference ID is{" "}
              <span className="font-mono font-semibold text-pl-black">
                {submittedRef}
              </span>
              . We will review your note and reply within{" "}
              <strong>24–48 hours</strong>.
            </p>
            <p className="text-xs text-zinc-600">
              Need to add anything? Email{" "}
              <a
                href="mailto:info@pinglabs.com"
                className="font-semibold text-[#CC0000] hover:underline"
              >
                info@pinglabs.com
              </a>{" "}
              with your reference ID.
            </p>
          </div>
        </div>
        <Button variant="secondary" size="sm" onClick={resetForm}>
          Send Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Group 1: Your Contact Details */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            01 · Contact Details
          </p>
          <span className="text-[11px] text-zinc-400">Takes under a minute</span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor="fullName" className={labelClass}>
              Full name
            </label>
            <input
              id="fullName"
              type="text"
              required
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Aarav Sharma"
              className={inputClass}
            />
            {errors.fullName ? (
              <p className="mt-1 text-xs font-medium text-pl-crimson">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div className="min-w-0">
            <label htmlFor="email" className={labelClass}>
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputClass}
            />
            {errors.email ? (
              <p className="mt-1 text-xs font-medium text-pl-crimson">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className="min-w-0">
            <label htmlFor="country" className={labelClass}>
              Country
            </label>
            <SelectDropdown
              id="country"
              label="Country"
              value={country}
              onChange={handleCountryChange}
              options={countrySelectOptions}
              searchable
              searchPlaceholder="Search country…"
            />
            {errors.country ? (
              <p className="mt-1 text-xs font-medium text-pl-crimson">
                {errors.country}
              </p>
            ) : null}
          </div>

          <div className="min-w-0">
            <label htmlFor="phoneNumber" className={labelClass}>
              Phone / WhatsApp number
            </label>
            <div className="flex flex-wrap sm:flex-nowrap items-stretch rounded-xl border border-zinc-200 bg-zinc-50/70 focus-within:border-pl-black focus-within:bg-white transition">
              <div
                className={`${
                  countryCode === "OTHER"
                    ? "flex-1 sm:flex-none sm:w-[90px] border-b sm:border-b-0"
                    : "w-[88px]"
                } shrink-0 border-r border-zinc-200`}
              >
                <SelectDropdown
                  label="Country calling code"
                  value={countryCode}
                  onChange={handleCallingCodeChange}
                  options={callingCodeSelectOptions}
                  searchable
                  searchPlaceholder="Code or country…"
                  compact
                  menuWidthClass="w-60"
                />
              </div>
              {countryCode === "OTHER" ? (
                <div className="flex w-28 sm:w-[76px] shrink-0 items-center border-b sm:border-b-0 sm:border-r border-zinc-200 px-3 sm:px-2.5">
                  <span className="font-mono text-sm text-zinc-400">+</span>
                  <input
                    aria-label="Custom country calling code"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={customCountryCode.replace(/^\+/, "")}
                    onChange={(e) =>
                      setCustomCountryCode(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="33"
                    className="w-full min-w-0 bg-transparent pl-1 py-2.5 font-mono text-sm text-pl-black placeholder:text-zinc-400 focus:outline-none"
                  />
                </div>
              ) : null}
              <input
                id="phoneNumber"
                type="tel"
                inputMode="tel"
                required
                autoComplete="tel-national"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Phone number"
                className={`${
                  countryCode === "OTHER" ? "basis-full sm:basis-auto" : ""
                } min-w-0 flex-1 rounded-r-xl bg-transparent px-3.5 py-2.5 text-sm text-pl-black placeholder:text-zinc-400 focus:outline-none`}
              />
            </div>
            {errors.countryCode || errors.phoneNumber ? (
              <p className="mt-1 text-xs font-medium text-pl-crimson">
                {errors.countryCode || errors.phoneNumber}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {/* Group 2: Background & Batch Preference */}
      <div className="space-y-4">
        <p className="border-b border-zinc-100 pb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          02 · Course &amp; Schedule Preference
        </p>

        {/* Tappable Background Chips — zero awkward dropdown! */}
        <div>
          <span className={labelClass}>What describes you best?</span>
          <div className="flex flex-wrap gap-2">
            {backgroundOptions.map((item) => {
              const active = background === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setBackground(item.value)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-2 text-xs sm:text-sm font-medium transition ${
                    active
                      ? "border-pl-black bg-pl-black text-white font-semibold"
                      : "border-zinc-200 bg-zinc-50/70 text-zinc-700 hover:border-zinc-400 hover:text-pl-black"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          {errors.background ? (
            <p className="mt-1.5 text-xs font-medium text-pl-crimson">
              {errors.background}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <span className={labelClass}>Preferred batch</span>
            <div className="grid grid-cols-2 rounded-xl border border-zinc-200 bg-zinc-100/70 p-1">
              {(["weekday", "weekend"] as const).map((option) => {
                const active = preferredBatch === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setPreferredBatch(option)}
                    aria-pressed={active}
                    className={`min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition ${
                      active
                        ? "bg-white text-pl-black shadow-xs"
                        : "text-zinc-600 hover:text-pl-black"
                    }`}
                  >
                    {option === "weekday" ? "Weekday" : "Weekend"}
                  </button>
                );
              })}
            </div>
            {errors.preferredBatch ? (
              <p className="mt-1 text-xs font-medium text-pl-crimson">
                {errors.preferredBatch}
              </p>
            ) : null}
          </div>

          <div className="min-w-0">
            <label htmlFor="courseInterest" className={labelClass}>
              Course
            </label>
            <SelectDropdown
              id="courseInterest"
              label="Course interest"
              value={courseInterest}
              onChange={setCourseInterest}
              options={courseSelectOptions}
            />
          </div>
        </div>
      </div>

      {/* Group 3: Optional Question + Consent */}
      <div className="space-y-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="message"
              className="text-xs sm:text-sm font-medium text-zinc-800"
            >
              Any question? <span className="text-zinc-400 font-normal">(optional)</span>
            </label>
            {message.length > 0 ? (
              <span className="font-mono text-[11px] text-zinc-400">
                {message.length}/1500
              </span>
            ) : null}
          </div>
          <textarea
            id="message"
            rows={3}
            maxLength={1500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask about batch timings, time zone, or syllabus…"
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-pl-black placeholder:text-zinc-400 transition focus:border-pl-black focus:bg-white focus:outline-none"
          />
          {errors.message ? (
            <p className="mt-1 text-xs font-medium text-pl-crimson">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-zinc-600">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#cc0000]"
            />
            <span>
              I agree to PINGLABS using these details to reply to my enquiry under the{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#CC0000] underline hover:text-pl-crimson"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.consentAccepted ? (
            <p className="mt-1 text-xs font-medium text-pl-crimson">
              {errors.consentAccepted}
            </p>
          ) : null}
        </div>

        {submitError ? (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-pl-crimson"
          >
            {submitError}
          </div>
        ) : null}

        <div className="pt-1 space-y-2.5">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full sm:w-auto disabled:opacity-60 disabled:pointer-events-none"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>
                Send Enquiry
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </Button>
          <p className="flex items-center gap-1.5 text-xs text-zinc-500">
            <Lock className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
            <span>No payment, bank, or UPI details requested here.</span>
          </p>
        </div>
      </div>
    </form>
  );
}
