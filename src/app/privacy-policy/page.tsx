import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Comprehensive Privacy Policy for PINGLABS (pinglabs.com) detailing personal data collection, consent, cloud storage, third-party limits, and user rights.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow={`Legal · Last Updated ${siteConfig.legal.lastUpdated}`}
        title="Privacy Policy"
        description="How PINGLABS collects, uses, protects, and limits responsibility for personal information on pinglabs.com."
      />

      <section className="py-10 sm:py-16 bg-white">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-8 text-sm sm:text-[15px] leading-relaxed text-zinc-700">
              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  1. Scope, Identity &amp; Right to Update Without Notice
                </h2>
                <p>
                  This Privacy Policy explains how <strong>PINGLABS</strong> ({siteConfig.domain}) handles personal data collected through our website, enquiry form, and related training communications. PINGLABS operates as an independent online technical training provider in its founding stage.
                </p>
                <p>
                  <strong>Changes Without Notice:</strong> PINGLABS reserves the right to modify, amend, update, or replace this Privacy Policy (or any page on {siteConfig.domain}) at any time, at its sole discretion, without prior individual notice. Any updated version takes effect immediately upon posting on this page with an updated &quot;Last Updated&quot; date (currently <strong>{siteConfig.legal.lastUpdated}</strong>). Your continued use of the website after changes are posted constitutes acceptance of the updated policy to the extent permitted by law.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  2. Personal Information We Collect
                </h2>
                <p>
                  We practice data minimization and collect only information you voluntarily provide or technical data strictly necessary to operate and secure the website:
                </p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    <strong>Enquiry Form Details:</strong> Full name, email address, country, country calling code, phone / WhatsApp number, educational or professional background, preferred batch (weekday or weekend), course interest, and any optional message you choose to write.
                  </li>
                  <li>
                    <strong>Consent Audit Record:</strong> Affirmative consent confirmation, policy version ({siteConfig.legal.privacyPolicyVersion}), and server submission timestamp.
                  </li>
                  <li>
                    <strong>Direct Communications:</strong> Emails or messages you voluntarily send to{" "}
                    <a
                      href={`mailto:${siteConfig.legal.grievanceEmail}`}
                      className="font-semibold text-[#CC0000] hover:underline"
                    >
                      {siteConfig.legal.grievanceEmail}
                    </a>
                    .
                  </li>
                  <li>
                    <strong>Basic Technical &amp; Security Logs:</strong> Standard HTTP request metadata (such as IP address, browser user-agent, and timestamps) processed transiently by our hosting provider and API anti-abuse controls to protect against spam and automated misuse.
                  </li>
                </ul>
                <p className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs sm:text-sm text-zinc-700">
                  <strong>No Sensitive Financial or Government IDs Collected Here:</strong> We do <strong>not</strong> ask for or store credit/debit card numbers, bank account numbers, UPI PINs, passwords, Aadhaar/PAN numbers, or passport details on {siteConfig.domain}.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  3. Purpose &amp; Lawful Basis of Processing
                </h2>
                <p>We process your personal information solely for legitimate operational and legal purposes, including:</p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Reviewing and replying to your course or batch enquiries (typical target response: {siteConfig.contact.responseSla}).</li>
                  <li>Sharing confirmed batch schedules, time-zone information, syllabi, or official enrolment steps when requested.</li>
                  <li>Delivering live online sessions, practice assessments, and post-completion recording access once you enrol.</li>
                  <li>Preventing automated spam, abuse, fraud, or security incidents on our forms and APIs.</li>
                  <li>Complying with applicable legal, regulatory, tax, or dispute-resolution obligations.</li>
                </ul>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  4. Affirmative Consent &amp; Withdrawal
                </h2>
                <p>
                  Enquiry consent is collected affirmatively via an unchecked-by-default checkbox before form submission, in alignment with India&apos;s Digital Personal Data Protection (DPDP) Act, 2023 and Consumer Protection (E-Commerce) Rules, 2020. We never use pre-ticked consent boxes, and we never sell or rent your personal data to data brokers or third-party marketers.
                </p>
                <p>
                  You may withdraw consent at any time by writing to{" "}
                  <a
                    href={`mailto:${siteConfig.legal.grievanceEmail}`}
                    className="font-semibold text-[#CC0000] hover:underline"
                  >
                    {siteConfig.legal.grievanceEmail}
                  </a>
                  . Withdrawing consent does not affect processing already lawfully completed or data we are legally required to retain.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  5. Third-Party Infrastructure &amp; Responsibility Boundaries
                </h2>
                <p>
                  To run a fast, affordable, modern training website, PINGLABS relies on reputable third-party cloud services:
                </p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    <strong>Cloud Database:</strong> Google Firebase (Cloud Firestore) for private server-written enquiry storage (no public client read access).
                  </li>
                  <li>
                    <strong>Website Hosting &amp; CDN:</strong> Netlify (or equivalent portable cloud host) for HTTPS serving, edge routing, and basic security logs.
                  </li>
                  <li>
                    <strong>Training &amp; Recording Tools (Post-Enrolment):</strong> Designated third-party video conferencing, cloud storage, and lab simulation software (such as Cisco Packet Tracer or EVE-NG).
                  </li>
                </ul>
                <p>
                  <strong>Third-Party Disclaimer:</strong> Each third-party provider operates under its own terms and privacy policies. To the maximum extent permitted by applicable law, PINGLABS is not responsible for service interruptions, independent data practices, external platform outages, or actions of third-party platforms outside PINGLABS&apos; direct administrative control, nor for external websites linked from {siteConfig.domain} (such as LinkedIn or Cisco portals).
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  6. International Learners &amp; Cross-Border Processing
                </h2>
                <p>
                  PINGLABS serves learners in India and internationally. By submitting an enquiry from outside India, you understand and consent that your enquiry details may be transferred to and processed on cloud servers located in India or other jurisdictions maintained by our cloud infrastructure providers.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  7. Data Security Safeguards &amp; Risk Limitation
                </h2>
                <p>
                  We apply reasonable technical and organizational safeguards—including HTTPS/TLS encryption in transit, strict server-side input validation, zero public client database permissions, and environment-isolated credentials—to protect personal data against unauthorized access.
                </p>
                <p>
                  However, no method of internet transmission or electronic storage is completely immune from risk. To the maximum extent permitted by law, PINGLABS does not guarantee absolute security and shall not be liable for unauthorized access resulting from user-side device compromise, phishing, third-party infrastructure failures, or events beyond our reasonable control.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  8. Data Retention &amp; Disposal
                </h2>
                <p>
                  Unenrolled enquiry records are retained only as long as reasonably needed to respond, follow up on upcoming batches, or handle support requests, and are periodically reviewed and purged once no longer required unless earlier deletion is requested. Enrolled learner records and payment references (once applicable) are retained for statutory accounting, tax, and legal compliance periods under Indian law.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  9. Your Privacy Rights
                </h2>
                <p>
                  Subject to applicable Indian laws (including the Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025) and statutory exemptions, you may request:
                </p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Confirmation and summary of personal data held from your enquiry.</li>
                  <li>Correction or updating of inaccurate or incomplete contact details.</li>
                  <li>Erasure of personal data no longer required for lawful purposes.</li>
                  <li>Withdrawal of consent or resolution of a privacy grievance.</li>
                </ul>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  10. Learners Under 18 Years of Age
                </h2>
                <p>
                  If you are under 18 years old (or the age of digital majority in your jurisdiction), please submit enquiries and participate in training only with the involvement and verifiable consent of a parent or legal guardian. PINGLABS does not knowingly collect data from children without guardian permission.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  11. Cookies &amp; Local Browser Storage
                </h2>
                <p>
                  At launch, {siteConfig.domain} uses <strong>no advertising or cross-site tracking cookies</strong>. Our interactive &quot;Quick CCNA Check&quot; widget stores a small list of played set numbers locally inside your own browser (<code className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded">localStorage</code>) purely so you see fresh random question sets without repeating—this preference never leaves your browser or identifies you personally. If optional analytics are introduced later, this policy will be updated accordingly.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  12. Contact &amp; Grievance Redressal
                </h2>
                <p>
                  To exercise any privacy right or raise a complaint, please contact:
                  <br />
                  <strong>Email:</strong>{" "}
                  <a
                    href={`mailto:${siteConfig.legal.grievanceEmail}`}
                    className="font-semibold text-[#CC0000] hover:underline"
                  >
                    {siteConfig.legal.grievanceEmail}
                  </a>
                  <br />
                  <strong>Grievance Redressal Desk:</strong> Managed via {siteConfig.legal.grievanceEmail}
                </p>
                <p>
                  We aim to acknowledge privacy and consumer grievances within <strong>48 hours</strong> and resolve them within <strong>30 days</strong> in accordance with applicable Indian regulations.
                </p>
              </section>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
