import {
  createFirestoreDocument,
  type FirestoreValue,
} from "@/lib/firebase/rest";
import type { EnquiryRepository } from "@/lib/repositories/enquiryRepository";
import type { EnquiryRecord } from "@/types";

const ENQUIRIES_COLLECTION = "enquiries";

export class FirestoreEnquiryRepository implements EnquiryRepository {
  async create(
    record: EnquiryRecord
  ): Promise<{ id: string; referenceId: string }> {
    const nowIso = new Date().toISOString();

    const fields: Record<string, FirestoreValue> = {
      referenceId: { stringValue: record.referenceId },
      fullName: { stringValue: record.fullName },
      email: { stringValue: record.email },
      countryCode: { stringValue: record.countryCode },
      phoneNumber: { stringValue: record.phoneNumber },
      phoneE164: { stringValue: record.phoneE164 },
      country: { stringValue: record.country },
      background: { stringValue: record.background },
      preferredBatch: { stringValue: record.preferredBatch },
      courseInterest: { stringValue: record.courseInterest },
      consentAccepted: { booleanValue: record.consentAccepted },
      consentPolicyVersion: { stringValue: record.consentPolicyVersion },
      consentTimestamp: { timestampValue: nowIso },
      status: { stringValue: record.status },
      sourcePage: { stringValue: record.sourcePage ?? "/contact" },
      createdAt: { timestampValue: nowIso },
      updatedAt: { timestampValue: nowIso },
    };

    if (record.message) {
      fields.message = { stringValue: record.message };
    }

    const { id } = await createFirestoreDocument(ENQUIRIES_COLLECTION, fields);

    return {
      id,
      referenceId: record.referenceId,
    };
  }
}

export function getEnquiryRepository(): EnquiryRepository {
  return new FirestoreEnquiryRepository();
}
