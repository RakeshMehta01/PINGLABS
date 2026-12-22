import { FieldValue } from "firebase-admin/firestore";
import { getAdminFirestore } from "@/lib/firebase/admin";
import type { EnquiryRepository } from "@/lib/repositories/enquiryRepository";
import type { EnquiryRecord } from "@/types";

const ENQUIRIES_COLLECTION = "enquiries";

export class FirestoreEnquiryRepository implements EnquiryRepository {
  async create(
    record: EnquiryRecord
  ): Promise<{ id: string; referenceId: string }> {
    const db = getAdminFirestore();

    const payload: Record<string, unknown> = {
      referenceId: record.referenceId,
      fullName: record.fullName,
      email: record.email,
      countryCode: record.countryCode,
      phoneNumber: record.phoneNumber,
      phoneE164: record.phoneE164,
      country: record.country,
      background: record.background,
      preferredBatch: record.preferredBatch,
      courseInterest: record.courseInterest,
      consentAccepted: record.consentAccepted,
      consentPolicyVersion: record.consentPolicyVersion,
      consentTimestamp: FieldValue.serverTimestamp(),
      status: record.status,
      sourcePage: record.sourcePage ?? "/contact",
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    };

    if (record.message) {
      payload.message = record.message;
    }

    const docRef = await db.collection(ENQUIRIES_COLLECTION).add(payload);

    return {
      id: docRef.id,
      referenceId: record.referenceId,
    };
  }
}

export function getEnquiryRepository(): EnquiryRepository {
  return new FirestoreEnquiryRepository();
}
