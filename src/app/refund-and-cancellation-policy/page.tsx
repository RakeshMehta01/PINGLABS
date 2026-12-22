import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { coursePricing, formatOriginalPrice, formatPrice } from "@/config/pricing";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Refund and Cancellation Policy",
  description:
    "Detailed Refund and Cancellation Policy for PINGLABS covering full-payment terms, voluntary cancellations, non-waivable statutory safeguards, and grievance redressal.",
  alternates: { canonical: "/refund-and-cancellation-policy" },
};

export default function RefundPolicyPage() {
  const ccnaPrice = coursePricing.ccna;

  return (
    <>
      <PageHeader
        eyebrow={`Legal · Last Updated ${siteConfig.legal.lastUpdated}`}
        title="Refund and Cancellation Policy"
        description="Payment terms, cancellation boundaries, exceptions, and consumer safeguards for PINGLABS programmes."
      />

      <section className="py-10 sm:py-16 bg-white">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-8 text-sm sm:text-[15px] leading-relaxed text-zinc-700">
              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  1. Policy Scope &amp; Right to Update Without Notice
                </h2>
                <p>
                  This Refund and Cancellation Policy applies to all live online training enrolments and related fees paid to <strong>PINGLABS</strong> ({siteConfig.domain}). Please read it carefully before confirming enrolment or sending payment.
                </p>
                <p>
                  <strong>Changes Without Notice:</strong> PINGLABS reserves the right to modify, revise, or replace this policy (or any page on {siteConfig.domain}) at any time without prior individual notice, with updates effective upon posting and reflected by the &quot;Last Updated&quot; date (<strong>{siteConfig.legal.lastUpdated}</strong>). For any already-confirmed enrolment, the published terms active at the time of payment apply unless mutually agreed otherwise or required by law.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  2. Fee &amp; Full One-Time Payment Structure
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
                    {ccnaPrice ? formatPrice(ccnaPrice) : "₹3,999"} for the initial Cisco CCNA training batch (PINGLABS is not currently GST-registered; no separate GST is charged).
                  </li>
                  <li>
                    <strong>Full Payment Only:</strong> Enrolment requires full one-time payment prior to batch confirmation. <strong>No instalment plans</strong>, split payments, or partial-payment seat holds are offered.
                  </li>
                  <li>
                    <strong>Payment Channel Safety:</strong> No automated payment gateway is configured on {siteConfig.domain} yet. Verified payment instructions are shared directly only when batch dates are finalized. PINGLABS is not responsible for funds transferred via unauthorized intermediaries.
                  </li>
                </ul>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  3. Voluntary Cancellation &amp; Batch Transfers
                </h2>
                <p>
                  Because founding-batch seats are limited and live instruction slots are allocated immediately upon confirmation, <strong>voluntary cancellations by the learner after confirmed enrolment are non-refundable</strong>, and <strong>batch transfers or deferrals to another cohort are not permitted</strong>.
                </p>
                <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs sm:text-sm text-pl-black">
                  <strong>Mandatory Statutory Consumer Safeguard:</strong> Nothing in this policy limits, waives, or overrides any non-waivable statutory rights or remedies available to consumers under applicable Indian law, including the <strong>Consumer Protection Act, 2019</strong> and the <strong>Consumer Protection (E-Commerce) Rules, 2020</strong>.
                </div>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  4. Batch Cancellation or Rescheduling by PINGLABS
                </h2>
                <p>
                  If PINGLABS cancels a scheduled batch entirely prior to commencement, confirmed learners will be offered their choice of:
                </p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>A <strong>full 100% refund</strong> of the course fee paid, returned via the original payment method; or</li>
                  <li>Moving their confirmed seat to the next scheduled batch (only if the learner actively chooses that option).</li>
                </ul>
                <p>
                  Reasonable rescheduling of individual live sessions (with make-up sessions or recordings provided) does not constitute cancellation of the batch.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  5. Situations Where Refunds Do Not Apply
                </h2>
                <p>To the maximum extent permitted by applicable law, PINGLABS is not responsible for and does not issue refunds for:</p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Change of mind, personal/work schedule conflicts, or loss of interest after confirmed enrolment.</li>
                  <li>Live classes missed by the learner (recordings are provided for revision after course completion per our Terms).</li>
                  <li>Learner-side internet outages, power failures, or device/OS inability to run third-party tools such as Packet Tracer or EVE-NG.</li>
                  <li>Expectations outside our stated scope—such as job placement, guaranteed interviews, or Cisco exam vouchers (none of which are promised or included).</li>
                  <li>Access suspension resulting from piracy, credential sharing, or violation of classroom conduct rules.</li>
                </ul>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  6. Exceptions Eligible for Review
                </h2>
                <p>Notwithstanding the non-refundable rule for voluntary cancellations, PINGLABS will review and process refunds where fairly or legally warranted, including:</p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Verified accidental duplicate payment for the same enrolment.</li>
                  <li>Material failure by PINGLABS to deliver core committed live sessions without reasonable make-up classes or resolution.</li>
                  <li>Any refund required under applicable consumer-protection laws.</li>
                </ul>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  7. Third-Party Exam Fees &amp; External Costs
                </h2>
                <p>
                  Official Cisco CCNA 200-301 exam fees, Pearson VUE testing charges, personal computer hardware, internet bills, or third-party software fees are completely separate from PINGLABS and are outside our responsibility or refund scope.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  8. Payment Disputes &amp; Chargebacks
                </h2>
                <p>
                  If you encounter a billing error or duplicate charge, please contact{" "}
                  <a
                    href={`mailto:${siteConfig.legal.grievanceEmail}`}
                    className="font-semibold text-[#CC0000] hover:underline"
                  >
                    {siteConfig.legal.grievanceEmail}
                  </a>{" "}
                  first so we can verify and resolve it promptly. Initiating unwarranted chargebacks after receiving live training access may result in immediate suspension of course and recording access while the dispute is reviewed.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-pl-black">
                  9. How to Request a Review or Raise a Grievance
                </h2>
                <p>
                  Send an email to{" "}
                  <a
                    href={`mailto:${siteConfig.legal.grievanceEmail}`}
                    className="font-semibold text-[#CC0000] hover:underline"
                  >
                    {siteConfig.legal.grievanceEmail}
                  </a>{" "}
                  with: (a) your full name, (b) registered email address, (c) payment reference/receipt details (once applicable), and (d) a clear explanation of the issue.
                </p>
                <p>
                  <strong>Response &amp; Settlement SLA:</strong> Grievances are acknowledged within <strong>48 hours</strong> and resolved within <strong>30 days</strong> in line with Indian e-commerce rules. Approved refunds are returned to the original payment source subject to standard banking and payment-provider settlement timelines (typically 5–10 business days once processed).
                </p>
              </section>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
