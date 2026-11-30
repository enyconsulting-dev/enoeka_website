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
  title: "Terms of Use | Eno Eka",
  description:
    "Read the terms that apply when you access Eno Eka's website, content, products, and services.",
  pathname: "/terms",
});

const sections: LegalNavItem[] = [
  { id: "acceptance", label: "Acceptance of terms" },
  { id: "definitions", label: "Definitions" },
  { id: "eligibility", label: "Eligibility" },
  { id: "use", label: "Use and restrictions" },
  { id: "intellectual-property", label: "Intellectual property" },
  { id: "disclaimer", label: "Disclaimer and advice" },
  { id: "user-content", label: "User content" },
  { id: "liability", label: "Limitation of liability" },
  { id: "indemnification", label: "Indemnification" },
  { id: "privacy", label: "Privacy policy" },
  { id: "third-party", label: "Third-party sites" },
  { id: "termination", label: "Termination" },
  { id: "disputes", label: "Governing law and disputes" },
  { id: "limitation-period", label: "Limitation period" },
  { id: "refund-policy", label: "Refund policy" },
  { id: "amendments", label: "Amendments" },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      eyebrow="Terms"
      description="The terms that govern access to Eno Eka’s website, content, products, and services."
      updated="November 30, 2026"
      sections={sections}
    >
      <LegalCallout>
        <p>
          Effective November 30, 2026. This website is operated by ENY Consulting Inc. By accessing
          or using our website and services, you agree to these Terms and our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </LegalCallout>

      <LegalSection id="acceptance" number="01" title="Acceptance of terms">
        <p>
          Welcome to Eno Eka. By accessing or using our website and Services, you agree to comply
          with and be bound by these Terms and our Privacy Policy. If you do not wish to proceed,
          you must immediately discontinue use of our website and Services. Obligations, liabilities,
          or terms applicable during your use of the platform will continue to bind you.
        </p>
      </LegalSection>

      <LegalSection id="definitions" number="02" title="Definitions">
        <p>For purposes of using this website, these terms mean:</p>
        <ul>
          <li>
            <strong>Content:</strong> All materials provided through the Services, including
            designs, editorial, text, graphics, audiovisual materials, photographs, videos, music,
            sound recordings, reports, documents, software, information, formulae, patterns, data,
            and other work.
          </li>
          <li>
            <strong>Services:</strong> Services, content, products, and applications provided by
            Eno Eka through its website and external digital applications.
          </li>
          <li>
            <strong>User or You:</strong> The individual or entity accessing or using this website
            or any Services provided by Eno Eka.
          </li>
          <li>
            <strong>We, Our, or Us:</strong> The Eno Eka website, operated by ENY Consulting Inc.
          </li>
          <li>
            <strong>These Terms:</strong> This Terms of Use agreement.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="eligibility" number="03" title="Eligibility">
        <p>
          This website is intended for users who have reached the age of majority in their
          jurisdiction and are in any event at least 13 years old. By using this site, you represent
          that you meet this requirement.
        </p>
      </LegalSection>

      <LegalSection id="use" number="04" title="Permitted use and restrictions">
        <p>
          You agree to use our website only for lawful purposes and in a manner that does not
          infringe the rights of, restrict, or inhibit any third party’s use of the website.
        </p>
        <LegalSubsection title="Permitted use">
          <p>
            You may view, copy, print, and share (but not modify) website Content only for
            informational, non-commercial purposes, provided that copies include the associated
            copyright notice or attribution and you comply with these Terms.
          </p>
        </LegalSubsection>
        <LegalSubsection title="Prohibited activities">
          <ul>
            <li>Unauthorized access to or use of the site or its servers.</li>
            <li>Uploading malicious content or engaging in fraudulent activity.</li>
            <li>
              Commercial copying, redistribution, or resale of site Content without explicit
              written authorization.
            </li>
            <li>
              Using data mining, robots, or similar data-gathering or extraction methods in
              connection with the Services.
            </li>
          </ul>
        </LegalSubsection>
      </LegalSection>

      <LegalSection id="intellectual-property" number="05" title="Intellectual property rights">
        <p>
          Unless otherwise stated, all Content on this website—including text, images, graphics,
          logos, trademarks, designs, software, and other materials—is the exclusive property of
          Eno Eka or its licensors and is protected by the copyright laws of Canada and
          international intellectual property treaties.
        </p>
        <p>
          You may not commercially copy, reproduce, distribute, or modify Content without Eno Eka’s
          prior written consent.
        </p>
      </LegalSection>

      <LegalSection id="disclaimer" number="06" title="Disclaimer, professional advice, and results">
        <LegalSubsection title="Website and content">
          <p>
            This website and its Content are provided “as is” and “as available,” without warranties
            of any kind, express or implied. Eno Eka does not guarantee that the site will be
            error-free or continuously available.
          </p>
        </LegalSubsection>
        <LegalSubsection title="No professional advice">
          <p>
            Information provided through the Services, including articles, documents, and general
            guidance, is for informational purposes only. It is not professional advice (including
            legal, financial, tax, or specific business advice) and does not create a professional
            relationship. Consult a qualified professional for advice tailored to your situation.
          </p>
        </LegalSubsection>
        <LegalSubsection title="No guarantee of results">
          <p>
            Clients have achieved positive results through our consulting, training, and coaching
            services, but every business is different and results vary. We cannot promise that you
            will achieve the same outcomes; results depend on your situation, actions, and other
            factors beyond our control. Examples and success stories illustrate what is possible and
            do not guarantee a specific result.
          </p>
        </LegalSubsection>
      </LegalSection>

      <LegalSection id="user-content" number="07" title="User content">
        <p>
          If you submit or upload feedback, comments, testimonials, or other content (“User
          Content”), you warrant that you own or control all rights to it and that it is not
          unlawful or defamatory.
        </p>
        <LegalCallout>
          <p>
            <strong>License grant:</strong> You grant Eno Eka a perpetual, worldwide,
            non-exclusive, royalty-free, fully paid, transferable, and sublicensable license to use,
            reproduce, modify, and display User Content for business, promotional, and operational
            purposes in any media, without compensation to you.
          </p>
        </LegalCallout>
        <p>
          Eno Eka reserves the right to monitor, remove, or modify User Content at its sole
          discretion.
        </p>
      </LegalSection>

      <LegalSection id="liability" number="08" title="Limitation of liability">
        <p>
          To the maximum extent permitted by applicable law, Eno Eka, its affiliates, and employees
          will not be liable in contract, statute, tort (including negligence), or otherwise for
          direct, indirect, incidental, consequential, or punitive damages arising from your use
          of, or inability to use, this website or its Content.
        </p>
        <LegalSubsection title="Exceptions and mandatory law">
          <p>
            These limitations do not apply to damages arising from Eno Eka’s gross negligence,
            willful misconduct, or fraud. They apply only to the maximum extent permitted by
            applicable law and do not affect consumer protection rights or liabilities that cannot
            be excluded, including under the Canada Consumer Protection Act, GDPR, or NDPA.
          </p>
        </LegalSubsection>
        <LegalSubsection title="Liability cap for paid services">
          <p>
            For liability arising from paid Services, ENY Consulting Inc.’s total aggregate
            liability to you will not exceed the amount you paid Eno Eka for the specific Service
            giving rise to the claim in the six months before the claim arose.
          </p>
        </LegalSubsection>
      </LegalSection>

      <LegalSection id="indemnification" number="09" title="Indemnification">
        <p>
          You agree to indemnify Eno Eka, its directors, employees, and agents from claims, damages,
          losses, or expenses (including legal fees) arising from your use of the website or
          violation of these Terms.
        </p>
      </LegalSection>

      <LegalSection id="privacy" number="10" title="Privacy policy">
        <p>
          Please review our <Link href="/privacy">Privacy Policy</Link> for information about how
          personal information is collected, used, and shared in connection with this website.
        </p>
      </LegalSection>

      <LegalSection id="third-party" number="11" title="Third-party sites">
        <p>
          This website may link to third-party websites. We are not responsible for their content,
          accuracy, or privacy practices. Any use of information linked from this website is at your
          own risk.
        </p>
      </LegalSection>

      <LegalSection id="termination" number="12" title="Termination">
        <p>
          We reserve the right to suspend, restrict, or terminate your access to this website or any
          part of the Services at any time, without notice, for any reason, including conduct that
          violates these Terms or is harmful to other users.
        </p>
      </LegalSection>

      <LegalSection id="disputes" number="13" title="Governing law, dispute resolution, and jurisdiction">
        <LegalSubsection title="13.1 Governing law">
          <p>
            Except where otherwise required by applicable data protection laws, this Agreement and
            disputes arising from or relating to your use of Eno Eka’s website, products, or
            services are governed by the laws of the Province of Alberta, Canada, without regard to
            conflict-of-law principles.
          </p>
          <p>
            This is subject to mandatory local privacy and consumer protection laws that may apply
            where you live, including:
          </p>
          <ul>
            <li>The Nigeria Data Protection Act (NDPA) and its GAID for users in Nigeria.</li>
            <li>The EU General Data Protection Regulation (GDPR) for users in the EU and UK.</li>
            <li>The California Consumer Privacy Act/California Privacy Rights Act (CCPA/CPRA) for users in California, USA.</li>
          </ul>
          <p>
            These local laws prevail only to the extent required to protect those statutory rights.
          </p>
        </LegalSubsection>
        <LegalSubsection title="13.2 Regulatory and data protection disputes">
          <p>
            Disputes or complaints about processing personal data should follow applicable
            regulatory recourse mechanisms before formal arbitration or court proceedings.
          </p>
          <ul>
            <li>
              <strong>Users in Nigeria:</strong> First submit a Standard Notice to Address Grievance
              (SNAG) to Eno Eka’s designated Privacy Officer under the NDPA GAID. If unresolved
              after Eno Eka’s written response (within 30 days), you may escalate to the Nigeria
              Data Protection Commission (NDPC), which has statutory authority to investigate and
              issue binding directives.
            </li>
            <li>
              <strong>Users in the EU/UK:</strong> You may complain to your local Data Protection
              Authority (DPA) under applicable law.
            </li>
            <li>
              <strong>Users in Canada:</strong> You may contact the Office of the Privacy
              Commissioner of Canada (OPC) or the applicable provincial authority.
            </li>
            <li>
              <strong>Users elsewhere:</strong> You may contact the competent data protection
              authority in your jurisdiction or Eno Eka’s DPO using the details in our{" "}
              <Link href="/privacy">Privacy Policy</Link>.
            </li>
          </ul>
          <p>
            Only after these regulatory remedies are exhausted—or where a matter is unrelated to
            data protection—may arbitration or court action proceed under Section 13.3.
          </p>
        </LegalSubsection>
        <LegalSubsection title="13.3 Commercial and contractual disputes">
          <p>
            Disputes relating to this Agreement, your contractual relationship with Eno Eka, or
            another non-regulatory matter should first be addressed through good-faith negotiations.
            If no settlement is reached within 30 days, the dispute will be referred to binding
            arbitration with these terms:
          </p>
          <ul>
            <li>Seat: Calgary, Alberta, Canada.</li>
            <li>Language: English.</li>
            <li>Number of arbitrators: One, appointed jointly by the parties.</li>
            <li>
              Scope: Private commercial or contractual disputes only. Arbitration does not override
              mandatory statutory or regulatory rights under Canadian, Nigerian, EU, or other
              applicable laws.
            </li>
          </ul>
          <p>
            The arbitrator’s decision is final and binding, and judgment on the award may be entered
            in any court of competent jurisdiction.
          </p>
        </LegalSubsection>
        <LegalSubsection title="13.4 Jurisdiction">
          <p>
            For enforcement or injunctive relief, each party submits to the non-exclusive
            jurisdiction of the courts of Alberta, Canada. Eno Eka may also initiate proceedings
            in your country of residence where required by law or necessary to enforce intellectual
            property, data protection, or contractual rights. Regulatory authorities, including the
            NDPC, OPC, or EU DPAs, retain jurisdiction over privacy and data-protection matters in
            their territories.
          </p>
        </LegalSubsection>
        <LegalSubsection title="13.5 Language and interpretation">
          <p>
            This Agreement will be interpreted in English, which prevails in any translation or
            arbitration proceedings.
          </p>
        </LegalSubsection>
      </LegalSection>

      <LegalSection id="limitation-period" number="14" title="Limitation period">
        <p>
          Any cause of action arising in connection with these Terms or the website must be
          commenced within one year after the claim or cause of action arose, or it will be barred.
        </p>
      </LegalSection>

      <LegalSection id="refund-policy" number="15" title="Refund policy">
        <p>
          The <Link href="/refund">Refund Policy</Link> forms part of these Terms of Use. It explains
          when a refund may be available for services and products, including training programs and
          digital products.
        </p>
        <LegalCallout>
          <p>
            If a separate signed agreement applies to your engagement, its terms take precedence
            where stated in the Refund Policy.{" "}
            <Link href="/refund">Read the full Refund Policy →</Link>
          </p>
        </LegalCallout>
      </LegalSection>

      <LegalSection id="amendments" number="16" title="Amendments">
        <p>
          Eno Eka reserves the right to modify these Terms at any time. We will post the revised
          version on the website with an updated last-updated date. Continued use of the website
          after amendments are posted constitutes acceptance of the amended Terms.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
