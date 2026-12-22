import type { CoursePricingConfig } from "@/types";

/**
 * Centralized, configurable course pricing.
 * Update fees here — all pages read from this single source of truth.
 * Do NOT add unconfirmed future prices here.
 */
export const coursePricing: Record<string, CoursePricingConfig> = {
  ccna: {
    courseSlug: "ccna",
    label: "Founding Batch Fee",
    originalAmount: 14999,
    amount: 3999,
    currency: "INR",
    currencySymbol: "₹",
    /** Founder confirmed: not GST-registered yet */
    taxNote: "Not GST-registered; no separate GST is charged.",
    fullPaymentOnly: true,
    instalmentsAllowed: false,
    examVoucherIncluded: false,
    isConfigured: true,
  },
};

export function formatPrice(config: CoursePricingConfig): string {
  return `${config.currencySymbol}${config.amount.toLocaleString("en-IN")}`;
}

export function formatOriginalPrice(config: CoursePricingConfig): string | null {
  if (!config.originalAmount) return null;
  return `${config.currencySymbol}${config.originalAmount.toLocaleString("en-IN")}`;
}
