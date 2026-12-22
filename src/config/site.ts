/**
 * PINGLABS — Centralized Site Configuration
 * Updated with founder-confirmed Phase 3 decisions (Dec 21, 2026).
 * Keep unconfirmed fields as `null` — never invent phone numbers, addresses, GSTINs, or legal entity names.
 */
export const siteConfig = {
  name: "PINGLABS",
  domain: "pinglabs.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pinglabs.com",
  tagline: "Understand Networks. Build Real Skills.",
  description:
    "Live online Cisco CCNA training by PINGLABS. Practical, concept-first networking education in simple English for students, graduates, working IT professionals, and career changers in India and worldwide.",
  category: "Network and Security Training Institute",
  delivery: {
    livePlatform: "Live online",
    recordingPlatform: "Recorded sessions",
    language: "Simple English",
    labTools: ["Cisco Packet Tracer", "EVE-NG"],
    recordingAccessPolicySummary:
      "Lifetime access to completed course recordings after course completion, subject to our recording-access policy.",
  },
  contact: {
    email: "info@pinglabs.com",
    /** Pending — founder will provide later */
    phoneDisplay: null as string | null,
    whatsappUrl: null as string | null,
    responseSla: "within 24–48 hours",
  },
  legal: {
    /** Pre-registration / no legal entity name yet — flagged for legal review prior to publication */
    entityName: null as string | null,
    registeredAddress: null as string | null,
    jurisdiction: null as string | null,
    gstRegistered: false,
    grievanceEmail: "info@pinglabs.com",
    grievanceOfficerName: null as string | null,
    privacyPolicyVersion: "v1.0",
    lastUpdated: "December 21, 2026",
    trademarkNotice:
      "Cisco and CCNA are trademarks of Cisco Systems, Inc. PINGLABS is an independent training provider and is not officially affiliated with, endorsed by, or accredited by Cisco.",
  },
  socialLinks: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/pinglabs-india",
    },
  ] as { label: string; href: string }[],
  brandAssets: {
    wordmark: {
      src: "/images/logo-pinglabs-trimmed.png",
      width: 1984,
      height: 288,
      alt: "PINGLABS logo",
    },
    emblem: {
      src: "/images/sitelogo-pinglabs.png",
      width: 1254,
      height: 1254,
      alt: "PINGLABS emblem showing Networking, Cybersecurity, Cloud Computing, and IT Training",
    },
  },
  features: {
    analyticsEnabled: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true",
    paymentGatewayConfigured: false,
  },
} as const;
