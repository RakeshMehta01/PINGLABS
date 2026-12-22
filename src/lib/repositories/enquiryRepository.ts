import type { EnquiryRecord } from "@/types";

/**
 * Portable Enquiry Repository Interface.
 * Keeps route handlers and UI decoupled from Firebase Firestore so switching
 * databases later requires changing only the repository implementation.
 *
 * Concrete Firestore Admin SDK implementation will be added in Phase 5.
 */
export interface EnquiryRepository {
  create(record: EnquiryRecord): Promise<{ id: string; referenceId: string }>;
}

export function generateEnquiryReference(): string {
  const year = new Date().getFullYear();
  const suffix = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `PL-${year}-${suffix}`;
}
