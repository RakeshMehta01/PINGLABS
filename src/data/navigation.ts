import type { NavItem } from "@/types";

/**
 * Primary desktop navigation — 5 concise items (Upcoming Batches removed per D-017;
 * batch interest lives inside /courses/ccna, Homepage, and /contact).
 * When a 2nd course launches, "CCNA Training" can upgrade to a "Courses" dropdown.
 */
export const primaryNavItems: NavItem[] = [
  { label: "CCNA Training", href: "/courses/ccna" },
  { label: "Learning", href: "/learning-experience" },
  { label: "Career Support", href: "/career-support" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
];

export const footerColumns = {
  training: [
    { label: "CCNA Training", href: "/courses/ccna" },
    { label: "Learning Experience", href: "/learning-experience" },
    { label: "Career Support", href: "/career-support" },
    { label: "Resources", href: "/resources" },
  ] satisfies NavItem[],
  institute: [
    { label: "About PINGLABS", href: "/about" },
    { label: "Contact / Enquiry", href: "/contact" },
  ] satisfies NavItem[],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms-and-conditions" },
    {
      label: "Refund and Cancellation Policy",
      href: "/refund-and-cancellation-policy",
    },
  ] satisfies NavItem[],
};
