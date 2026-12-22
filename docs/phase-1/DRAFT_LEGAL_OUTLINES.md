# PINGLABS — Draft Legal & Policy Outlines

> [!CAUTION]
> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW BEFORE PUBLICATION.**  
> These documents are structural outlines prepared during Phase 1 Discovery to capture business rules, regulatory alignment considerations, and placeholder fields. They do **not** constitute legal advice. No legal entity name, registered address, GST number, phone number, or official email has been invented.

---

## Regulatory Context Researched (India — For Legal Reviewer)

1. **Consumer Protection Act, 2019 & Consumer Protection (E-Commerce) Rules, 2020**
   - Digital/online courses must clearly disclose price, refund/cancellation terms, delivery mode, and grievance redressal details *before* purchase.
   - **Rule 4(8):** Cancellation charges/terms cannot unfairly penalize the consumer asymmetrically if the provider cancels.
   - **Rule 4(9):** Consent must be explicit and affirmative (no pre-ticked checkboxes).
   - **Rule 4(10):** Accepted refunds must be processed in a timely manner.
   - A blanket *"non-refundable under any circumstances"* clause **does not override statutory consumer rights** (e.g., non-commencement by provider, material misrepresentation, or fundamental deficiency in service).
2. **Digital Personal Data Protection (DPDP) Act, 2023 & DPDP Rules, 2025**
   - DPDP Rules, 2025 were notified by MeitY on **November 14, 2025**, with phased core compliance obligations leading up to **mid-May 2027**.
   - Requires clear, itemized pre-collection privacy notices, free/specific/informed/unconditional consent, purpose limitation, data security safeguards, breach notification procedures, data principal rights (access/correction/erasure), and a grievance contact.
3. **Trademark & Certification Notice**
   - CCNA and Cisco are trademarks of Cisco Systems, Inc. PINGLABS must clearly state it is an **independent training provider**, not officially accredited or authorized by Cisco unless formal authorization is obtained.

---

## 1. Privacy Policy — Draft Structure (`/privacy-policy`)

**Status:** Draft Outline — `Pending confirmation` (legal details & legal review required)

1. **Effective Date & Version:** `[EFFECTIVE_DATE]` | Last Updated: `[LAST_UPDATED_DATE]`
2. **Who We Are (Data Fiduciary):**
   - Brand: PINGLABS (`pinglabs.com`)
   - Legal Entity Name: `[LEGAL_ENTITY_NAME]`
   - Registered Address: `[REGISTERED_ADDRESS]`
   - Privacy / Grievance Contact Email: `[PRIVACY_EMAIL]`
   - Grievance Officer Name & Contact: `[GRIEVANCE_OFFICER_DETAILS]`
3. **Personal Data We Collect:**
   - Via Contact/Enquiry Form: Full name, email address, country calling code, phone number, country, educational/professional background, preferred batch (weekday/weekend), course interest, message/question, and timestamped privacy consent record.
   - Technical/Operational Data (if applicable): Basic server logs / aggregate privacy-respecting analytics (`[ANALYTICS_TOOL_IF_USED]`).
   - Explicit note: *No payment card, bank, or UPI credentials are collected directly on the website during the current phase.*
4. **Purpose & Lawful Basis of Processing:**
   - Responding to course enquiries and providing requested batch/course details.
   - Scheduling counselling/communication via email, phone, or messaging platforms the user selects.
   - Compliance with applicable legal, accounting, or tax obligations once enrolment occurs.
   - Note on affirmative, explicit consent (unchecked checkbox) and ability to withdraw consent.
5. **Data Storage, Security & Third-Party Processors:**
   - Enquiry data stored in **Google Firebase (Cloud Firestore)** with restricted access rules (no public read access).
   - Hosting via **Netlify** (note potential cross-border processing / region `[FIRESTORE_REGION]`).
   - Live training and recording delivery (post-enrolment) via **Google Meet** and **Google Drive**.
   - Statement that personal data is **not sold** to third parties.
6. **International Users:**
   - Notice for learners outside India regarding processing in India / cloud infrastructure regions (`[DATA_TRANSFER_STATEMENT]`).
7. **Data Retention & Deletion:**
   - Enquiries retained for `[RETENTION_PERIOD, e.g., 12–24 months]` unless enrolled or deletion requested sooner.
   - Enrolled learner billing/tax records retained per applicable statutory financial/tax laws.
8. **Your Rights (DPDP Act & Applicable Laws):**
   - Right to access, correct, update, erase personal data, withdraw consent, and nominate/raise grievances.
   - How to submit a request (`[PRIVACY_EMAIL]`).
9. **Children's / Minors' Data:**
   - Policy note regarding learners under 18 (requiring parental/guardian consent where applicable under DPDP Act — legal counsel to confirm exact wording).
10. **Cookies & Tracking:**
    - Current launch scope: Minimal/essential cookies only (update if marketing/analytics cookies are added later).
11. **Changes to This Policy & Breach Notice Commitment:**
    - How updates are communicated; statutory breach notification compliance.

---

## 2. Terms and Conditions — Draft Structure (`/terms-and-conditions`)

**Status:** Draft Outline — `Pending confirmation` (legal details & legal review required)

1. **Acceptance of Terms & Business Identity:**
   - Legal Entity: `[LEGAL_ENTITY_NAME]`, operating as PINGLABS (`pinglabs.com`), `[REGISTERED_ADDRESS]`.
2. **Scope of Services:**
   - Live instructor-led online technical training (initially Cisco CCNA preparation) delivered via **Google Meet**, with recorded sessions shared via **Google Drive**.
   - Clarifies what is **included** vs. **not included** (e.g., official Cisco certification exam fees and **exam vouchers are NOT included** unless expressly confirmed in writing).
3. **Independent Training Provider Disclaimer:**
   - PINGLABS is an independent training institute and is **not** a Cisco Networking Academy, Cisco Learning Partner, or officially affiliated/accredited by Cisco Systems, Inc. All third-party trademarks belong to their respective owners.
4. **Enrolment, Fees & Payment Terms:**
   - Founding-batch price: `₹3,999` (configurable per batch/course; taxes/GST disclosure: `[GST_APPLICABILITY_AND_DETAILS]`).
   - **Full payment at once** prior to confirmed enrolment.
   - **No instalment options or instalment plans** are offered.
   - Payment method instructions are communicated through confirmed official channels only (no payment gateway configured yet).
5. **Batch Schedules, Modifications & Force Majeure:**
   - Exact dates, durations, timings, and time zone are confirmed per batch before enrolment confirmation.
   - Reasonable rescheduling policy (e.g., trainer illness/technical outage) with make-up session notice.
6. **Lifetime Recording-Access Policy:**
   - Clearly defines **"lifetime access to completed course recordings"**:
     - Applies *after* course completion (not partial/cancelled enrolments).
     - Defines "lifetime" realistically (e.g., *for the operational lifetime of the PINGLABS programme / Google Drive hosting arrangement*, subject to reasonable platform migration with notice).
     - Personal, non-transferable, view-only/non-redistribution license tied to the enrolled learner's email address.
     - Explicitly prohibits downloading (if restricted), sharing, reselling, screen-recording for redistribution, or uploading recordings publicly.
7. **Career Support & No-Guarantee Disclaimer:**
   - Clear statement that PINGLABS provides **career guidance, mock interview preparation, and potential candidate recommendations** when a learner is technically ready and an opportunity exists.
   - **No guarantee of employment, job placement, interview calls, salary outcomes, or exam passage.**
8. **Learner Conduct & Technical Requirements:**
   - Respectful classroom conduct; right to suspend access for harassment, disruption, or piracy/credential sharing.
   - Learner responsibility for reliable internet, device, and lab software setup.
9. **Intellectual Property:**
   - Original PINGLABS notes, slides, lab guides, assignments, and recordings remain PINGLABS IP.
   - No copying or redistribution permitted.
10. **Limitation of Liability & Governing Law:**
    - `[GOVERNING_LAW_AND_JURISDICTION, e.g., Courts of [CITY, STATE], India]`.
11. **Contact & Grievance Redressal:**
    - `[SUPPORT_EMAIL]`, `[GRIEVANCE_OFFICER_DETAILS]`, acknowledgement/resolution SLA (aligned with E-Commerce Rules: **48 hours** acknowledgement, **1 month** resolution).

---

## 3. Refund and Cancellation Policy — Draft Structure (`/refund-and-cancellation-policy`)

**Status:** Draft Outline — `Pending confirmation` (legal review mandatory before publication)

1. **Pre-Purchase Disclosure:**
   - Displayed clearly and linked prior to enrolment/payment confirmation (per Consumer Protection E-Commerce Rules, 2020).
2. **Payment Structure:**
   - All enrolments require **full one-time payment** (`₹3,999` for the initial founding batch, or the confirmed published fee for future batches).
   - **No instalment plans** or partial-payment seat holds are offered at launch.
3. **Voluntary Cancellation by the Learner:**
   - **Intended policy:** Once enrolment is confirmed, **voluntary cancellations by the learner are non-refundable**.
   - **Legal safeguard clause (mandatory):** *Nothing in this policy limits, waives, or overrides any non-waivable consumer rights or remedies available under applicable Indian law, including the Consumer Protection Act, 2019, and the Consumer Protection (E-Commerce) Rules, 2020.*
   - Legal counsel to advise whether adding a clear pre-batch cooling-off window (e.g., *full refund if cancelled X days before Batch Start Date*) or batch-transfer option is preferable for trust and regulatory robustness.
4. **Cancellation or Non-Delivery by PINGLABS:**
   - If PINGLABS cancels a batch prior to commencement, learners are offered the choice of: (a) a **full 100% refund** via the original payment method, or (b) transfer to the next confirmed batch (learner's choice).
   - Symmetric fairness notice aligned with Rule 4(8) of the Consumer Protection (E-Commerce) Rules, 2020.
5. **Exceptions / Reviewable Cases:**
   - Duplicate accidental payment.
   - Material failure to deliver core committed live sessions due to PINGLABS-side causes without reasonable make-up/alternative.
6. **Batch Transfer / Deferral (Optional — Pending Founder Decision):**
   - `[POLICY_PENDING: Can a confirmed learner request one-time transfer to the next batch before classes start?]`
7. **How to Request a Refund Review / Grievance:**
   - Email: `[SUPPORT_EMAIL]` / `[GRIEVANCE_OFFICER_DETAILS]`
   - Required details: Full name, registered email, batch name, payment reference, reason for request.
   - Response timeline: Acknowledgement within **48 hours**, resolution within **30 days** (per Indian E-Commerce Rules).
   - Approved refund processing window: `[e.g., 5–10 business days]` to the original payment source.
8. **Exam Fee / Voucher Exclusion:**
   - Official Cisco exam fees/vouchers are separate third-party charges and are not covered by PINGLABS refunds.
