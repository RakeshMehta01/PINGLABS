import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { coursePricing, formatOriginalPrice, formatPrice } from "@/config/pricing";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing pinglabs.in, live CCNA training, fees, recording access, disclaimers, and limitation of liability.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  const ccnaPrice = coursePricing.ccna;

  return (
    <>
      <PageHeader
        eyebrow={`Legal · Last Updated ${siteConfig.legal.lastUpdated}`}
        title="Terms and Conditions"
        description="Rules, disclaimers, and liability boundaries governing access to pinglabs.in and PINGLABS training."
      />

      <section className="py-10 sm:py-16 bg-white">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-8 text-sm sm:text-[15px] leading-relaxed text-zinc-700">
              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  1. Acceptance of Terms
                </h2>
                <p>
                  By accessing, browsing, using any interactive tool on, or submitting an enquiry or enrolling through <strong>{siteConfig.domain}</strong> (&quot;Website&quot;), you agree to be bound by these Terms and Conditions (&quot;Terms&quot;), together with our Privacy Policy and Refund and Cancellation Policy. PINGLABS operates as an independent online technical training provider in India.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  2. Right to Update Terms &amp; Website Without Notice
                </h2>
                <p>
                  <strong>PINGLABS reserves the right to change, modify, add, or remove any portion of these Terms, any course syllabus, fees for unconfirmed/future batches, schedules, or any page on {siteConfig.domain} at any time, without prior individual notice.</strong> Changes take effect immediately upon posting with an updated &quot;Last Updated&quot; date (currently <strong>{siteConfig.legal.lastUpdated}</strong>). It is your responsibility to check this page periodically for updates.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  3. Independent Training Provider &amp; Exam Exclusion
                </h2>
                <p>{siteConfig.legal.trademarkNotice}</p>
                <p>
                  Official Cisco certification exam registration, exam scheduling, Pearson VUE fees, and <strong>Cisco exam vouchers are NOT included</strong> in PINGLABS course fees unless explicitly stated in writing. Cisco Systems, Inc. controls all official exam rules, passing scores, blueprint retirements (including the CCNA 200-301 v1.1 to v2.0 transition), and certification validity; PINGLABS holds no responsibility for external exam changes, booking issues, or exam results.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  4. Training Scope, Delivery &amp; Schedule Flexibility
                </h2>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    <strong>Format &amp; Language:</strong> Live online instructor-led training (40 live hours for the initial CCNA programme), delivered in Simple English.
                  </li>
                  <li>
                    <strong>Curriculum Scope:</strong> Core instruction follows foundational networking topics and CCNA 200-301 v1.1, with key v2.0 bridge topics introduced at a practical overview level within the 40-hour scope. PINGLABS may adjust session pacing or topic sequence for pedagogical clarity.
                  </li>
                  <li>
                    <strong>Schedule Confirmation:</strong> Exact start dates, class days, timings, time zone, and calendar duration are confirmed directly before enrolment opens. Submitting an enquiry does not reserve a seat or guarantee a specific timetable.
                  </li>
                  <li>
                    <strong>Session Rescheduling:</strong> PINGLABS reserves the right to reschedule individual classes due to instructor availability, power/internet issues, or unforeseen events, providing reasonable notice and make-up sessions or recordings.
                  </li>
                </ul>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  5. Fees, Payment Terms &amp; No-Transfer Policy
                </h2>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    <strong>Founding Batch Fee:</strong>{" "}
                    {ccnaPrice && formatOriginalPrice(ccnaPrice) ? (
                      <>
                        <span className="line-through text-zinc-400">
                          {formatOriginalPrice(ccnaPrice)}
                        </span>{" "}
                      </>
                    ) : null}
                    {ccnaPrice ? formatPrice(ccnaPrice) : "₹3,999"} (PINGLABS is not currently GST-registered; no separate GST is charged). Fees for future batches or new courses are configurable and communicated prior to enrolment.
                  </li>
                  <li>
                    <strong>Full One-Time Payment:</strong> Enrolment requires full payment upfront before seat confirmation. <strong>No instalment options, partial payments, or credit plans</strong> are offered.
                  </li>
                  <li>
                    <strong>No Payment Collected on Website Yet:</strong> No payment gateway is active on {siteConfig.domain}; official payment instructions are shared directly only after batch schedules are confirmed. PINGLABS is not responsible for payments sent to unauthorized accounts or unverified links.
                  </li>
                  <li>
                    <strong>No Batch Transfers:</strong> Batch transfers or deferrals between cohorts are <strong>not permitted</strong> once enrolment is confirmed, except where required by applicable law or if PINGLABS cancels a batch prior to start.
                  </li>
                </ul>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  6. Recording-Access Policy (&quot;Lifetime Access&quot;)
                </h2>
                <p>
                  Enrolled learners receive lifetime access to completed course recordings <strong>after course completion</strong>, subject strictly to the following conditions:
                </p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    &quot;Lifetime access&quot; means the active operational lifetime of the PINGLABS CCNA programme and its third-party cloud storage arrangement (with reasonable notice if migrated). It does not constitute a perpetual guarantee against third-party platform discontinuation or force majeure data loss.
                  </li>
                  <li>
                    Access is personal, non-transferable, and granted solely to the enrolled learner&apos;s verified email account.
                  </li>
                  <li>
                    Sharing credentials, downloading for redistribution, screen-recording, reselling, or uploading recordings publicly is not allowed and may result in immediate access termination without refund.
                  </li>
                  <li>
                    PINGLABS is not liable for individual class recording corruption, third-party cloud downtime, or temporary access interruptions outside our reasonable control.
                  </li>
                </ul>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  7. Learner Responsibilities &amp; Technical Requirements
                </h2>
                <p>
                  You are solely responsible for ensuring you have a working laptop or desktop, stable internet connection, electricity backup, audio/microphone setup, and sufficient system hardware to install and run third-party lab software (including <strong>Cisco Packet Tracer</strong> and <strong>EVE-NG</strong>).
                </p>
                <p>
                  PINGLABS is not responsible for missed live sessions due to personal schedules, time-zone misunderstandings, local ISP outages, OS incompatibilities, or hardware limitations on your device.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  8. Career Support — Clear Non-Guarantee Disclaimer
                </h2>
                <p>
                  PINGLABS provides technical mock interview preparation, career guidance, and may recommend technically ready learners when a suitable opportunity exists. <strong>PINGLABS does not guarantee jobs, job placement, interview calls, minimum salary packages, career transitions, or official Cisco certification exam results.</strong> Employment decisions rest solely with external employers and depend on individual effort, communication, and market conditions.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  9. Website Interactive Tools &amp; Educational Content Disclaimer
                </h2>
                <p>
                  Interactive tools on {siteConfig.domain}—including the Subnet Playground, Packet Tracer visualizer, 30-set Quick CCNA Check, and study guides in Resources—are provided strictly as general educational aids. While we strive for accuracy, PINGLABS makes no warranty that website tools or articles are error-free, uninterrupted, or sufficient on their own for production network changes or exam qualification. Never apply lab configurations directly to live production enterprise networks without independent testing and authorization.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  10. Acceptable Conduct &amp; Access Suspension
                </h2>
                <p>
                  Learners must maintain respectful, professional behavior during live classes and communications. PINGLABS reserves the right to remove or suspend access for any learner engaging in harassment, session disruption, unauthorized recording/piracy, credential sharing, or abusive conduct, without liability or refund (to the extent permitted by law).
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  11. Intellectual Property Rights
                </h2>
                <p>
                  The PINGLABS name, logo, website layout, code, interactive tools, original guides, notes, assignments, mock tests, and class recordings are the intellectual property of PINGLABS (or used under applicable permissions). You receive a limited, revocable, non-exclusive personal license for individual learning only. Commercial reuse, scraping, cloning, or redistribution is prohibited.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  12. Disclaimer of Warranties &amp; Limitation of Liability
                </h2>
                <p>
                  To the maximum extent permitted by applicable law, the website, interactive tools, live sessions, and recordings are provided on an <strong>&quot;as is&quot; and &quot;as available&quot;</strong> basis without warranties of any kind, whether express or implied (including fitness for a particular purpose, uninterrupted availability, or specific career/exam outcomes).
                </p>
                <p>
                  To the maximum extent permitted by applicable law, PINGLABS and its founder/instructors shall <strong>not</strong> be liable for any indirect, incidental, special, consequential, or punitive damages—including loss of income, lost job opportunities, failed certification exams, data loss, or device damage—arising out of or related to your use of {siteConfig.domain} or participation in training. In all cases where liability cannot be completely excluded by law, PINGLABS&apos; total aggregate liability shall not exceed the actual course fee paid by you to PINGLABS for the specific batch in question. Nothing in these Terms limits non-waivable consumer rights under Indian law.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  13. Indemnification &amp; Force Majeure
                </h2>
                <p>
                  You agree to indemnify and hold harmless PINGLABS from claims, damages, or expenses resulting from your misuse of the website, unauthorized sharing of training content, or violation of these Terms. PINGLABS is not liable for delays or failure to perform obligations caused by events beyond reasonable control, including internet/telecom disruptions, cloud provider outages, natural disasters, public health emergencies, power failures, or government restrictions.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  14. Governing Law &amp; Grievance Contact
                </h2>
                <p>
                  These Terms are governed by the laws of India. Subject to applicable non-waivable statutory consumer protections, disputes arising out of or relating to these Terms or the Website are subject to the jurisdiction of competent courts in India.
                </p>
                <p>
                  For questions or formal grievances, email{" "}
                  <a
                    href={`mailto:${siteConfig.legal.grievanceEmail}`}
                    className="font-semibold text-[#CC0000] hover:underline"
                  >
                    {siteConfig.legal.grievanceEmail}
                  </a>
                  . Grievances are acknowledged within <strong>48 hours</strong> and addressed within <strong>30 days</strong> under applicable Indian e-commerce rules.
                </p>
              </section>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
