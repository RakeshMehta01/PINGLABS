import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { FirebaseNotConfiguredError } from "@/lib/firebase/admin";
import { generateEnquiryReference } from "@/lib/repositories/enquiryRepository";
import { getEnquiryRepository } from "@/lib/repositories/firestoreEnquiryRepository";
import { checkRateLimit } from "@/lib/security/rateLimit";
import { enquirySchema } from "@/lib/validation/enquiry";
import type { EnquiryRecord } from "@/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: NextRequest) {
  try {
    const clientIp = getClientIp(request);
    const rate = checkRateLimit(`enquiry:${clientIp}`);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many enquiries submitted from this connection. Please wait a few minutes and try again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, message: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Silent anti-spam honeypot handling: pretend success without writing to Firestore
    if (
      body &&
      typeof body === "object" &&
      "website" in body &&
      typeof (body as { website?: unknown }).website === "string" &&
      (body as { website: string }).website.trim().length > 0
    ) {
      return NextResponse.json(
        { ok: true, referenceId: generateEnquiryReference() },
        { status: 200 }
      );
    }

    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }

      return NextResponse.json(
        {
          ok: false,
          message: "Please check the highlighted fields and try again.",
          errors: fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceId = generateEnquiryReference();

    const record: EnquiryRecord = {
      referenceId,
      fullName: data.fullName,
      email: data.email,
      countryCode: data.countryCode,
      phoneNumber: data.phoneNumber,
      phoneE164: `${data.countryCode}${data.phoneNumber}`,
      country: data.country,
      background: data.background,
      preferredBatch: data.preferredBatch,
      courseInterest: data.courseInterest,
      message: data.message,
      consentAccepted: data.consentAccepted,
      consentPolicyVersion: siteConfig.legal.privacyPolicyVersion,
      sourcePage: data.sourcePage ?? "/contact",
      status: "new",
    };

    const repository = getEnquiryRepository();
    const saved = await repository.create(record);

    return NextResponse.json(
      {
        ok: true,
        referenceId: saved.referenceId,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof FirebaseNotConfiguredError) {
      console.warn(
        "[PINGLABS /api/enquiries] Firebase Admin env vars are not configured yet."
      );
      return NextResponse.json(
        {
          ok: false,
          message: `Our online enquiry database is being connected. Please email ${siteConfig.contact.email} directly and we will reply within 24–48 hours.`,
        },
        { status: 503 }
      );
    }

    console.error("[PINGLABS /api/enquiries] Failed to save enquiry.");
    return NextResponse.json(
      {
        ok: false,
        message: `Something went wrong while saving your enquiry. Please try again or email ${siteConfig.contact.email}.`,
      },
      { status: 500 }
    );
  }
}
