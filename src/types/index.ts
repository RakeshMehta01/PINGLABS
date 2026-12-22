export type BlueprintTag = "v1.1" | "v2.0" | "both";

export type BatchPreference = "weekday" | "weekend";

export type CourseSlug = "ccna";

export interface CurriculumModule {
  id: string;
  title: string;
  blueprintTag: BlueprintTag;
  v1DomainRef?: string;
  v2DomainRef?: string;
  summary: string;
  topics: {
    label: string;
    blueprintTag: BlueprintTag;
  }[];
}

export interface CourseFaq {
  question: string;
  answer: string;
}

export interface CoursePricingConfig {
  courseSlug: string;
  label: string;
  originalAmount?: number;
  amount: number;
  currency: "INR";
  currencySymbol: "₹";
  taxNote: string | null; // null until GST status is confirmed
  fullPaymentOnly: true;
  instalmentsAllowed: false;
  examVoucherIncluded: false;
  isConfigured: true;
}

export interface CourseDefinition {
  slug: string;
  shortTitle: string;
  title: string;
  examCode: string;
  status: "active" | "planned";
  category: "Networking" | "Cybersecurity" | "Cloud Computing" | "IT Infrastructure";
  tagline: string;
  description: string;
  deliveryMode: string;
  recordingPlatform: string;
  recordingPolicySummary: string;
  blueprintStatus: "v1.1" | "v2.0" | "pending_confirmation";
  blueprintNote: string;
  /** Unconfirmed values stay null so UI renders honest TBC labels */
  durationLabel: string | null;
  liveHoursLabel: string | null;
  batchSizeLabel: string | null;
  languageLabel: string | null;
  labToolsLabel: string | null;
  learningOutcomes: string[];
  prerequisites: string[];
  modules: CurriculumModule[];
  faqs: CourseFaq[];
}

export interface BatchSchedule {
  id: string;
  courseSlug: string;
  type: BatchPreference;
  label: string;
  /** Nullable until confirmed — never invent dates, days, timings, or time zone */
  startDate: string | null;
  days: string | null;
  timing: string | null;
  timeZone: string | null;
  duration: string | null;
  liveHours: string | null;
  status: "tbc" | "open" | "closed";
  statusNote: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface EnquiryInput {
  fullName: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  country: string;
  background:
    | "college_student"
    | "fresh_graduate"
    | "working_it_professional"
    | "career_changer"
    | "other";
  preferredBatch: BatchPreference;
  courseInterest: string;
  message?: string;
  consentAccepted: true;
  sourcePage?: string;
  /** Anti-spam honeypot field — must remain empty for real users */
  website?: string;
}

export interface EnquiryRecord extends Omit<EnquiryInput, "website"> {
  referenceId: string;
  phoneE164: string;
  consentPolicyVersion: string;
  status: "new" | "contacted" | "interested" | "enrolled" | "closed" | "spam";
}
