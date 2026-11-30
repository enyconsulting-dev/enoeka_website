import Link from "next/link";
import {
  LegalCallout,
  LegalPage,
  LegalSection,
  LegalSubsection,
  type LegalNavItem,
} from "@/components/LegalPage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Refund Policy | Eno Eka",
  description:
    "Review refund eligibility and how to request a refund for Eno Eka programs, services, and digital products.",
  pathname: "/refund",
});

const sections: LegalNavItem[] = [
  { id: "scope", label: "Scope and application" },
  { id: "eligibility", label: "When a refund is available" },
  { id: "digital-access", label: "Portal and digital access" },
  { id: "ineligible", label: "Other ineligible grounds" },
  { id: "request", label: "How to request a refund" },
  { id: "updates", label: "Updates and commitment" },
  { id: "contact", label: "Contact information" },
];

export default function RefundPage() {
  return (
    <LegalPage
      title="Refund Policy"
      eyebrow="Refund Policy"
      description="Understand when a refund may be available, how to submit a request, and which agreement governs your purchase."
      updated="November 30, 2026"
      sections={sections}
    >
      <LegalCallout>
        <p>
          This Refund Policy forms part of our <Link href="/terms">Terms of Use</Link>. Unless a
          separate agreement applies, it covers products and services offered by Eno Eka. Nothing in
          this Policy limits rights that cannot be excluded under applicable law.
        </p>
      </LegalCallout>

      <LegalSection id="scope" number="01" title="Scope and application">
        <p>
          This Policy applies to services and products offered by Eno Eka, including:
        </p>
        <ul>
          <li>Consulting and advisory services.</li>
          <li>Coaching and mentoring programs.</li>
          <li>Training, workshops, and group sessions.</li>
          <li>Digital products, including online courses, eBooks, templates, and workbooks.</li>
        </ul>
        <p>
          It governs engagements and transactions unless otherwise stated in a separate, signed
          document. The refund rule for classes, programs, courses, and other offerings with portal
          or digital access is set out below. Consulting or advisory work covered by a separate
          signed agreement is governed by that agreement.
        </p>
        <LegalSubsection title="Which document takes precedence">
          <p>
            If there is a conflict, the terms of the executed Master Services Agreement (MSA),
            Statement of Work (SOW), Service Level Agreement (SLA), Coaching Agreement, or Course
            Terms between Eno Eka and the client take precedence.
          </p>
        </LegalSubsection>
      </LegalSection>

      <LegalSection id="eligibility" number="02" title="When a refund is available">
        <p>
          A refund is available only if <strong>both</strong> of the following are true when we
          receive your request:
        </p>
        <ol>
          <li>The class or program has not yet started.</li>
          <li>You have not been granted access to the portal.</li>
        </ol>
        <LegalCallout>
          <p>
            A request received after the class or program has started, or after portal access has
            been granted, is not eligible for a refund, except where otherwise required by law.
          </p>
        </LegalCallout>
      </LegalSection>

      <LegalSection id="digital-access" number="03" title="No refund after portal access">
        <p>
          Once portal access is granted, a purchase is treated as digital content. This includes
          access to digital courses and downloads. At that point, the sale is final and no refund
          will be issued, except where otherwise required by law.
        </p>
        <p>
          If a digital course or download has been accessed, opened, or used in whole or in part,
          the purchase is deemed completed.
        </p>
      </LegalSection>

      <LegalSection id="ineligible" number="04" title="Other ineligible grounds">
        <p>
          Unless otherwise required by law, refunds will not be granted for:
        </p>
        <ul>
          <li>
            A change of mind or personal circumstances after purchase, once the class or program
            has started or portal access has been granted.
          </li>
          <li>Dissatisfaction with outcomes where the service or product was delivered as described.</li>
          <li>Sessions missed or not completed by the client.</li>
          <li>
            The client’s failure to provide information, access, or cooperation needed to complete
            the service.
          </li>
          <li>User-side technical issues, including device, browser, or connectivity problems.</li>
        </ul>
      </LegalSection>

      <LegalSection id="request" number="05" title="How to request a refund">
        <p>
          To request a refund under the eligibility criteria in Section 2, send written notice to
          the contact below <strong>before the class or program starts and before portal access is
          granted</strong>.
        </p>
        <LegalSubsection title="Include the following">
          <ul>
            <li>Identify the purchase, class, or program.</li>
            <li>Confirm that the class or program has not started and portal access has not been granted.</li>
            <li>State the reason for the request.</li>
          </ul>
        </LegalSubsection>
        <LegalSubsection title="Review and processing">
          <ul>
            <li>
              <strong>Review:</strong> We will review the request against purchase and access
              records and determine eligibility under this Policy and any applicable agreement.
            </li>
            <li>
              <strong>Decision:</strong> We will notify you in writing of the outcome within 45
              business days of receiving a complete request.
            </li>
            <li>
              <strong>Approved refunds:</strong> Monetary refunds typically take 15 to 30 business
              days to process.
            </li>
          </ul>
        </LegalSubsection>
      </LegalSection>

      <LegalSection id="updates" number="06" title="Policy updates and commitment">
        <p>
          We may update this Policy periodically to reflect business changes or new services. When
          we do, the revised version will be posted on our website with an updated effective date.
        </p>
        <p>
          If you believe your request meets the eligibility conditions, contact us. Our team will
          carefully review it against this Policy.
        </p>
      </LegalSection>

      <LegalSection id="contact" number="07" title="Contact information">
        <p>For refund requests, contact:</p>
        <ul>
          <li>Attention: Enelo Omeje, Compliance Officer</li>
          <li>
            Email: <a href="mailto:eno@enoeka.com">eno@enoeka.com</a>
          </li>
          <li>Address: 246 Stewart Green SW Unit #6164, Calgary, AB T3H 3C8, Canada</li>
        </ul>
        <LegalCallout>
          <p>
            Review the <Link href="/terms">Terms of Use</Link> or{" "}
            <Link href="/privacy">Privacy Policy</Link>.
          </p>
        </LegalCallout>
      </LegalSection>
    </LegalPage>
  );
}
