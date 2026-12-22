/**
 * Verified Company Partners / Alumni Employer Logos (Config Ready)
 * -----------------------------------------------------------------
 * Leave empty until real partnerships or written permissions are confirmed.
 * Never add unverified MNC or startup logos (trademark & misleading-ad compliance).
 */
export interface VerifiedPartner {
  name: string;
  logoSrc?: string;
  websiteUrl?: string;
}

export const verifiedPartners: VerifiedPartner[] = [];
