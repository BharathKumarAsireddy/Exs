import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms of Service | EXS Finance Solutions",
  description:
    "The terms that govern your use of the EXS Finance Solutions LLC website and services.",
};

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout title="Terms of Service" lastUpdated="July 21, 2026">
      <section>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By using this website or engaging EXS Finance Solutions LLC
          (&ldquo;EXS Finance Solutions,&rdquo; &ldquo;we,&rdquo;
          &ldquo;us,&rdquo; or &ldquo;our&rdquo;) for services, you agree to
          these Terms of Service. If you do not agree, please do not use our
          website or services.
        </p>
      </section>

      <section>
        <h2>2. Description of Services</h2>
        <p>
          We provide bookkeeping, payroll management, sales tax filing, bill
          pay, invoicing, and fractional CFO services to businesses. The
          specific scope, deliverables, and fees for any engagement are
          defined in a separate signed service agreement between you and EXS
          Finance Solutions, which takes precedence over this general
          website disclaimer.
        </p>
      </section>

      <section>
        <h2>3. Engagement and Onboarding</h2>
        <p>
          Submitting a form on this website or booking a discovery call does
          not create a client relationship. A formal engagement begins only
          once both parties have agreed to and signed a service agreement.
        </p>
      </section>

      <section>
        <h2>4. Fees and Payment</h2>
        <p>
          Fees for services are quoted individually based on the scope of
          work and are detailed in your service agreement. Payment terms,
          due dates, and any late fees will also be set out in that
          agreement.
        </p>
      </section>

      <section>
        <h2>5. Client Responsibilities</h2>
        <p>
          You agree to provide accurate, complete, and timely financial
          information and documentation needed for us to perform our
          services. Delays or inaccuracies in the information you provide
          may affect the accuracy or timeliness of our work.
        </p>
      </section>

      <section>
        <h2>6. Confidentiality</h2>
        <p>
          We treat your financial and business information as confidential
          and will not disclose it to third parties except as necessary to
          provide our services, as authorized by you, or as required by law.
        </p>
      </section>

      <section>
        <h2>7. Disclaimer</h2>
        <p>
          Our bookkeeping and advisory services are not a substitute for
          independent legal, tax, or investment advice. While we aim for
          accuracy and diligence in all work we perform, results depend in
          part on the accuracy and completeness of information you provide,
          and we cannot guarantee specific financial or business outcomes.
        </p>
      </section>

      <section>
        <h2>8. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by law, EXS Finance Solutions&rsquo;
          liability for any claim arising from our services is limited to
          the fees paid for the specific service giving rise to the claim.
        </p>
      </section>

      <section>
        <h2>9. Governing Law</h2>
        <p>
          These Terms are governed by the laws of the State of Florida,
          without regard to its conflict of law principles.
        </p>
      </section>

      <section>
        <h2>10. Changes to These Terms</h2>
        <p>
          We may update these Terms from time to time. The &ldquo;Last
          updated&rdquo; date at the top of this page reflects the most
          recent revision.
        </p>
      </section>

      <section>
        <h2>11. Contact Us</h2>
        <p>
          If you have questions about these Terms, please contact us at{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-brand-600 underline">
            {CONTACT.email}
          </a>{" "}
          or {CONTACT.phone}.
        </p>
      </section>
    </LegalPageLayout>
  );
}
