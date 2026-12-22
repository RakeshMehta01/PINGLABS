import { z } from "zod";

export const backgroundOptions = [
  { value: "college_student", label: "College Student" },
  { value: "fresh_graduate", label: "Fresh Graduate" },
  { value: "working_it_professional", label: "Working IT Professional" },
  { value: "career_changer", label: "Career Changer" },
  { value: "other", label: "Other" },
] as const;

export const countryCallingCodes = [
  { code: "+91", label: "India (+91)", iso: "IN" },
  { code: "+971", label: "UAE (+971)", iso: "AE" },
  { code: "+966", label: "Saudi Arabia (+966)", iso: "SA" },
  { code: "+974", label: "Qatar (+974)", iso: "QA" },
  { code: "+968", label: "Oman (+968)", iso: "OM" },
  { code: "+965", label: "Kuwait (+965)", iso: "KW" },
  { code: "+973", label: "Bahrain (+973)", iso: "BH" },
  { code: "+65", label: "Singapore (+65)", iso: "SG" },
  { code: "+60", label: "Malaysia (+60)", iso: "MY" },
  { code: "+44", label: "United Kingdom (+44)", iso: "GB" },
  { code: "+1", label: "United States / Canada (+1)", iso: "US" },
  { code: "+61", label: "Australia (+61)", iso: "AU" },
  { code: "+49", label: "Germany (+49)", iso: "DE" },
  { code: "+31", label: "Netherlands (+31)", iso: "NL" },
  { code: "+353", label: "Ireland (+353)", iso: "IE" },
  { code: "+234", label: "Nigeria (+234)", iso: "NG" },
  { code: "+254", label: "Kenya (+254)", iso: "KE" },
  { code: "+27", label: "South Africa (+27)", iso: "ZA" },
  { code: "+63", label: "Philippines (+63)", iso: "PH" },
  { code: "+94", label: "Sri Lanka (+94)", iso: "LK" },
  { code: "+977", label: "Nepal (+977)", iso: "NP" },
  { code: "+880", label: "Bangladesh (+880)", iso: "BD" },
  { code: "+64", label: "New Zealand (+64)", iso: "NZ" },
] as const;

export const countryOptions = [
  { code: "IN", name: "India" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "SA", name: "Saudi Arabia" },
  { code: "QA", name: "Qatar" },
  { code: "OM", name: "Oman" },
  { code: "KW", name: "Kuwait" },
  { code: "BH", name: "Bahrain" },
  { code: "SG", name: "Singapore" },
  { code: "MY", name: "Malaysia" },
  { code: "GB", name: "United Kingdom" },
  { code: "US", name: "United States" },
  { code: "CA", name: "Canada" },
  { code: "AU", name: "Australia" },
  { code: "NZ", name: "New Zealand" },
  { code: "DE", name: "Germany" },
  { code: "NL", name: "Netherlands" },
  { code: "IE", name: "Ireland" },
  { code: "NG", name: "Nigeria" },
  { code: "KE", name: "Kenya" },
  { code: "ZA", name: "South Africa" },
  { code: "PH", name: "Philippines" },
  { code: "LK", name: "Sri Lanka" },
  { code: "NP", name: "Nepal" },
  { code: "BD", name: "Bangladesh" },
  { code: "OTHER", name: "Other Country" },
] as const;

const extraCountryToCode: Record<string, string> = {
  CA: "+1",
  OTHER: "OTHER",
};

export function getCallingCodeForCountry(iso: string): string {
  return (
    countryCallingCodes.find((item) => item.iso === iso)?.code ??
    extraCountryToCode[iso] ??
    "OTHER"
  );
}

export function getCountryForCallingCode(
  code: string,
  currentCountry: string
): string {
  if (code === "OTHER") return "OTHER";
  if (code === "+1" && (currentCountry === "US" || currentCountry === "CA")) {
    return currentCountry;
  }
  return (
    countryCallingCodes.find((item) => item.code === code)?.iso ?? currentCountry
  );
}

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  countryCode: z
    .string()
    .trim()
    .transform((val) => {
      const cleaned = val.replace(/\s+/g, "");
      if (!cleaned) return "";
      return cleaned.startsWith("+") ? cleaned : `+${cleaned}`;
    })
    .refine(
      (val) => /^\+\d{1,4}$/.test(val),
      "Enter a valid country calling code (e.g. +33)."
    ),
  phoneNumber: z
    .string()
    .trim()
    .transform((val) => val.replace(/[\s\-()]/g, ""))
    .refine(
      (val) => /^\d{6,15}$/.test(val),
      "Enter a valid phone number (6 to 15 digits, without country code)."
    ),
  country: z.string().trim().min(2, "Please select your country.").max(60),
  background: z.enum(
    [
      "college_student",
      "fresh_graduate",
      "working_it_professional",
      "career_changer",
      "other",
    ],
    { errorMap: () => ({ message: "Please select your background." }) }
  ),
  preferredBatch: z.enum(["weekday", "weekend"], {
    errorMap: () => ({ message: "Please select weekday or weekend." }),
  }),
  courseInterest: z.string().trim().min(2).max(60),
  message: z
    .string()
    .trim()
    .max(1500, "Message must be 1,500 characters or fewer.")
    .optional(),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: "You must consent to the Privacy Policy before submitting.",
    }),
  }),
  sourcePage: z.string().trim().max(120).optional(),
  website: z.string().max(0).optional(), // honeypot
});

export type ValidatedEnquiry = z.infer<typeof enquirySchema>;
