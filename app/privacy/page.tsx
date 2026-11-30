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
  title: "Privacy Policy | Eno Eka",
  description:
    "Learn how Eno Eka, operated by ENY Consulting Inc., collects, uses, shares, and protects personal information.",
  pathname: "/privacy",
});

const sections: LegalNavItem[] = [
  { id: "scope", label: "Scope and framework" },
  { id: "consent", label: "Obtaining consent" },
  { id: "data", label: "Data we collect and use" },
  { id: "rights", label: "Your privacy rights" },
  { id: "sharing", label: "Sharing and transfers" },
  { id: "security", label: "Security and retention" },
  { id: "children", label: "Children and third-party links" },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      eyebrow="Privacy"
      description="A clear account of how we handle personal information across our website, services, and communications."
      updated="November 30, 2026"
      sections={sections}
    >
      <LegalCallout>
        <p>
          This website is operated by <strong>ENY Consulting Inc.</strong> This Privacy Policy is
          effective as of November 30, 2026. We review and update it as our data practices or
          applicable laws change, including the GDPR, NDPA and its GAID, and CCPA/CPRA.
        </p>
        <p>
          Unless stated otherwise, this Policy applies to Eno Eka websites, externally facing
          digital applications, services, tools, and other data processing where Eno Eka acts as a
          Data Controller or local equivalent.
        </p>
      </LegalCallout>

      <LegalSection id="scope" number="01" title="Scope, commitment, and legal framework">
        <LegalSubsection title="Our commitment">
          <p>
            Eno Eka is committed to maintaining the privacy, accuracy, and security of your
            personal data. This Policy details our practices as a Data Controller and Data
            Processor for data collected through our services, website, and communications.
          </p>
          <p>
            We extend the most robust data subject rights found across international law to
            individuals globally, regardless of location.
          </p>
        </LegalSubsection>
        <LegalSubsection title="Legal framework">
          <p>This Policy is designed to comply with the requirements of these primary legislations:</p>
          <ul>
            <li>
              <strong>Canada:</strong> The Personal Information Protection and Electronic Documents
              Act (PIPEDA) and the Alberta Personal Information Protection Act (PIPA).
            </li>
            <li>
              <strong>European Union and UK:</strong> The General Data Protection Regulation (GDPR)
              and equivalent UK legislation.
            </li>
            <li>
              <strong>Nigeria:</strong> The Nigeria Data Protection Act (NDPA) and its binding
              General Application and Implementation Directive (GAID).
            </li>
            <li>
              <strong>United States:</strong> The California Consumer Privacy Act/California Privacy
              Rights Act (CCPA/CPRA).
            </li>
          </ul>
        </LegalSubsection>
        <LegalSubsection title="Accountability and contact">
          <p>
            Our Data Protection Officer (DPO) reports directly to the highest level of management
            and is responsible for compliance with this Policy and applicable data protection laws.
          </p>
          <ul>
            <li>Data Protection Officer: Enelo Omeje</li>
            <li>
              Email for privacy matters: <a href="mailto:eno@enoeka.com">eno@enoeka.com</a>
            </li>
            <li>Phone: +234 913 958 4561</li>
            <li>Head office: 246 Stewart Green SW Unit #6164, Calgary, AB T3H 3C8, Canada</li>
            <li>
              Website: <a href="https://www.enoeka.com/">enoeka.com</a>
            </li>
          </ul>
        </LegalSubsection>
      </LegalSection>

      <LegalSection id="consent" number="02" title="Obtaining consent">
        <ol>
          <li>
            Except where otherwise permitted by law, Eno Eka does not collect, use, or disclose your
            personal data without your consent.
          </li>
          <li>
            You accept this Privacy Policy when you give consent upon accessing our platforms, using
            our services, content, features, technologies, or functions, or visiting any of our
            offices for official or non-official purposes.
          </li>
        </ol>
      </LegalSection>

      <LegalSection id="data" number="03" title="Personal data we collect and processing principles">
        <LegalSubsection title="Categories of data collected">
          <p>
            The information we collect depends on how you interact with us, our website, and our
            services.
          </p>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  <th scope="col">Examples</th>
                  <th scope="col">Source</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Identity and contact</td>
                  <td>Name, address, email, phone number, job title, company name</td>
                  <td>Direct correspondence, service agreements, account registration</td>
                </tr>
                <tr>
                  <td>Professional</td>
                  <td>Resumes, employment history, certifications, academic credentials</td>
                  <td>HR consulting, career coaching, training program registration</td>
                </tr>
                <tr>
                  <td>Financial and transaction</td>
                  <td>Payment information, billing records, transaction history</td>
                  <td>Service purchases and invoicing</td>
                </tr>
                <tr>
                  <td>Technical and usage</td>
                  <td>IP address, browser type, device identifiers, site usage logs, cookie data</td>
                  <td>Web servers, analytics platforms, marketing tools</td>
                </tr>
                <tr>
                  <td>Sensitive personal data</td>
                  <td>
                    Health, biometric, or genetic data relevant to employment or service provision
                  </td>
                  <td>
                    HR or coaching assessments, where applicable and legally permissible; collected
                    only with explicit consent
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </LegalSubsection>
        <LegalSubsection title="Legal basis for processing">
          <p>We process personal data on the following valid legal grounds:</p>
          <ul>
            <li>
              <strong>Contractual necessity:</strong> To fulfill a service agreement with you, such
              as software delivery or consulting.
            </li>
            <li>
              <strong>Consent:</strong> Your voluntary, clear, and specific agreement, such as a
              marketing subscription or processing sensitive data. You may withdraw consent at any
              time.
            </li>
            <li>
              <strong>Legal obligation:</strong> To comply with laws, including tax reporting and
              regulatory disclosures.
            </li>
            <li>
              <strong>Legitimate interest:</strong> For business operations where your rights are
              not overridden, such as security, fraud prevention, and service improvement, assessed
              through a legitimate interest assessment.
            </li>
          </ul>
        </LegalSubsection>
        <LegalSubsection title="How we use your information">
          <ul>
            <li>
              <strong>Provide and maintain our services:</strong> Process transactions and fulfill
              your requests for products or services.
            </li>
            <li>
              <strong>Improve and personalize your experience:</strong> Analyze trends, administer
              the site, and understand how users as a group use our services and resources.
            </li>
            <li>
              <strong>Communicate with you:</strong> Respond to inquiries and send service updates,
              security alerts, and support messages.
            </li>
            <li>
              <strong>Marketing and promotions:</strong> Send newsletters, promotional materials,
              and information about services and offers where you have explicitly consented.
            </li>
            <li>
              <strong>Security and fraud prevention:</strong> Protect our systems and detect,
              prevent, and address technical issues or illegal activities.
            </li>
            <li>
              <strong>Legal compliance:</strong> Comply with applicable laws, regulations, and
              legal process.
            </li>
          </ul>
        </LegalSubsection>
      </LegalSection>

      <LegalSection id="rights" number="04" title="Data subject rights and recourse">
        <p>
          We extend the following rights, mandated by the GDPR and NDPA GAID, to all individuals
          globally. We commit to responding to valid requests within one calendar month.
        </p>
        <LegalSubsection title="Core data subject rights">
          <ul>
            <li>
              <strong>Access:</strong> Request copies of your personal data.
            </li>
            <li>
              <strong>Rectification:</strong> Ask us to correct inaccurate information or complete
              information you believe is incomplete.
            </li>
            <li>
              <strong>Erasure:</strong> Request deletion of your personal data, under certain
              conditions.
            </li>
            <li>
              <strong>Restriction:</strong> Request that we restrict processing, under certain
              conditions.
            </li>
            <li>
              <strong>Objection:</strong> Object to our processing, under certain conditions.
            </li>
            <li>
              <strong>Data portability:</strong> Request that we transfer data we have collected to
              another organization or directly to you, under certain conditions.
            </li>
            <li>
              <strong>Disclosure and deletion:</strong> Request disclosure of the categories and
              specific pieces of personal data collected about you, and request deletion where
              applicable.
            </li>
            <li>
              <strong>Opt out of sale or sharing:</strong> We do not sell personal data for monetary
              payment. Certain cookies and tracking data used for cross-context behavioral
              advertising may be considered “sharing.” You have the right to opt out by contacting
              us at <a href="mailto:eno@enoeka.com">eno@enoeka.com</a>.
            </li>
          </ul>
        </LegalSubsection>
        <LegalSubsection title="Automated processing and AI transparency">
          <p>
            You have the right not to be subject to a decision based solely on automated processing,
            including profiling, that produces legal effects or similarly significantly affects
            you, as provided by the GDPR and NDPA GAID.
          </p>
          <p>We use automated processes primarily for:</p>
          <ul>
            <li>
              Website analytics and customization, using cookies and usage data to tailor your
              experience and suggest relevant services or training programs.
            </li>
            <li>Security and fraud prevention, including screening for suspicious activity or bot traffic.</li>
            <li>
              Preliminary automated scoring of job applications or training program interest using
              defined, objective criteria.
            </li>
          </ul>
          <p>
            Eno Eka does not make fully automated decisions without human review that would result
            in refusal of a contract, such as a job offer, service agreement, or course enrollment.
            Decisions with significant legal or contractual effect are subject to human review.
          </p>
          <p>Where automated processing is used, you may:</p>
          <ul>
            <li>Request that a qualified Eno Eka representative review an automated decision.</li>
            <li>Provide your viewpoint and formally challenge the outcome.</li>
            <li>
              Request meaningful information about the logic involved, including the categories of
              data used.
            </li>
          </ul>
        </LegalSubsection>
        <LegalSubsection title="Nigerian grievance and accountability procedure (NDPA GAID)">
          <p>
            For data subjects resident in Nigeria, we follow these recourse mechanisms under the
            NDPA and GAID:
          </p>
          <ul>
            <li>
              <strong>Standard Notice to Address Grievance (SNAG):</strong> If you believe your
              rights under the NDPA have been infringed, you may submit a formal SNAG to the
              designated Privacy Officer. It should describe the alleged violation, the personal
              data involved, and the remedy sought.
            </li>
            <li>
              <strong>Company response:</strong> We are committed to issuing a substantive response
              to a valid SNAG within 30 days of receipt.
            </li>
            <li>
              <strong>Final recourse:</strong> If you are dissatisfied with our response or do not
              receive one within the required timeline, you may lodge a complaint with the Nigeria
              Data Protection Commission (NDPC), in line with the NDPA.
            </li>
            <li>
              <strong>Indigenous DPO:</strong> Eno Eka has appointed an indigenous DPO to oversee
              NDPA compliance and manage SNAG submissions and local regulatory correspondence, in
              recognition of the company’s significant presence and data processing operations in
              Nigeria.
            </li>
          </ul>
        </LegalSubsection>
      </LegalSection>

      <LegalSection id="sharing" number="05" title="Data sharing, transfers, and vendors">
        <LegalSubsection title="Sharing and third-party processors">
          <p>We do not sell personal data for monetary payment. We share data only when necessary to deliver services and under strict controls:</p>
          <ul>
            <li>
              <strong>Service providers:</strong> IT providers, cloud hosting services, payment
              processors, and licensed consultants acting as Data Processors on our behalf.
            </li>
            <li>
              <strong>Data Processing Agreements:</strong> Our third-party processors are bound by
              legally compliant DPAs requiring data security, confidentiality, and purpose
              limitation, and compliance with GDPR and GAID requirements.
            </li>
          </ul>
        </LegalSubsection>
        <LegalSubsection title="International data transfers">
          <p>
            As a Canadian entity, your data is primarily processed in Canada. When data is
            transferred outside your jurisdiction, we put appropriate safeguards in place:
          </p>
          <ul>
            <li>
              <strong>EU/UK data:</strong> We rely on mechanisms such as Standard Contractual
              Clauses (SCCs) approved by the European Commission or UK Information Commissioner’s
              Office (ICO).
            </li>
            <li>
              <strong>Nigerian data:</strong> Transfers outside Nigeria are secured by verifying
              that the recipient country has an NDPC-recognized adequacy decision or by implementing
              approved contractual clauses, in line with the GAID.
            </li>
          </ul>
        </LegalSubsection>
        <LegalSubsection title="Corporate changes">
          <p>
            In a merger, acquisition, or sale of assets, we may transfer your personal data to the
            acquiring entity, provided that entity commits to following a privacy policy consistent
            with this one.
          </p>
        </LegalSubsection>
      </LegalSection>

      <LegalSection id="security" number="06" title="Security, retention, and operational compliance">
        <LegalSubsection title="Data security and safeguards">
          <p>
            We implement physical, technical, and administrative safeguards—including SSL/TLS
            encryption, secure network architecture, role-based access controls, and regular
            penetration testing—to protect your data from loss, unauthorized access, and misuse.
          </p>
        </LegalSubsection>
        <LegalSubsection title="Data breach notification">
          <ul>
            <li>
              <strong>Regulator notification:</strong> We will notify the relevant supervisory
              authority, such as the Office of the Privacy Commissioner (OPC) or NDPC, without undue
              delay and, where feasible, no later than 72 hours after becoming aware of a personal
              data breach, unless the breach is unlikely to pose a risk to individuals’ rights and
              freedoms.
            </li>
            <li>
              <strong>Data subject notification:</strong> We will notify affected individuals
              without undue delay when a breach is likely to result in a high risk to their rights
              and freedoms.
            </li>
          </ul>
        </LegalSubsection>
        <LegalSubsection title="Data retention">
          <p>
            We retain personal information only as long as necessary to fulfill the purposes for
            which it was collected or as required by law. Where no specific legal retention period
            applies, data is securely destroyed or anonymized.
          </p>
          <ul>
            <li>
              General business contact records are retained during the business relationship plus a
              reasonable period to defend legal claims.
            </li>
            <li>
              Records related to legal obligations, such as financial records, are retained as
              required by tax or financial law.
            </li>
          </ul>
        </LegalSubsection>
      </LegalSection>

      <LegalSection id="children" number="07" title="Children’s privacy and third-party links">
        <LegalSubsection title="Children’s privacy">
          <p>
            Our services are not intended for individuals under 16. We do not knowingly collect
            personally identifiable information from children under 13. If you believe a minor has
            shared personal information with us without parent or guardian consent, contact{" "}
            <a href="mailto:eno@enoeka.com">eno@enoeka.com</a> and we will make every effort to
            delete it from our records.
          </p>
        </LegalSubsection>
        <LegalSubsection title="Third-party links and marketing">
          <p>
            Our website may link to third-party websites. Those websites have their own terms and
            privacy policies, and Eno Eka is not responsible for them. We encourage you to review
            the privacy policies of any third-party websites you visit.
          </p>
          <p>
            If you are a client or a website user who has purchased products or services from us, we
            may use your contact details to tell you about similar products or services that may
            interest you, in compliance with applicable direct marketing laws. We send marketing
            messages only when you tick the relevant boxes while engaging with us. Each message
            explains how to opt out of future communications free of charge.
          </p>
          <p>
            Eno Eka does not control third-party websites or their privacy practices and is not
            responsible for their representations, information, warranties, or content. Review
            their privacy policies before providing personal information.
          </p>
        </LegalSubsection>
        <LegalCallout>
          <p>
            For questions or to exercise a privacy right, email{" "}
            <a href="mailto:eno@enoeka.com">eno@enoeka.com</a>. You can also review our{" "}
            <Link href="/terms">Terms of Use</Link>.
          </p>
        </LegalCallout>
      </LegalSection>
    </LegalPage>
  );
}
