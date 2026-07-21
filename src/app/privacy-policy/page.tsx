import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy | EXS Finance Solutions",
  description:
    "How EXS Finance Solutions LLC collects, uses, and protects your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="July 21, 2026">
      <section>
        <h2>1. Introduction</h2>
        <p>
          EXS Finance Solutions LLC (&ldquo;EXS Finance Solutions,&rdquo;
          &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) respects
          your privacy and is committed to protecting the personal information
          you share with us. This Privacy Policy explains what information we
          collect, how we use it, and the choices you have.
        </p>
      </section>

      <section>
        <h2>2. Information We Collect</h2>
        <p>When you use our website or contact us, we may collect:</p>
        <ul>
          <li>
            Contact details you submit through our forms, such as your name,
            business name, email address, phone number, and message.
          </li>
          <li>
            Information you provide when engaging our bookkeeping, payroll,
            tax, or advisory services, which is governed separately by your
            signed service agreement.
          </li>
          <li>
            Basic technical information collected automatically by our
            website host, such as browser type and pages visited.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. How We Use Your Information</h2>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Respond to inquiries and schedule discovery calls.</li>
          <li>Provide and manage the services you request from us.</li>
          <li>Maintain accurate business and financial records for our clients.</li>
          <li>Improve our website and communications.</li>
          <li>Comply with applicable legal and regulatory obligations.</li>
        </ul>
      </section>

      <section>
        <h2>4. Cookies and Tracking</h2>
        <p>
          Our website may use basic cookies or similar technologies required
          for the site to function correctly. We do not currently use
          third-party advertising trackers on this site.
        </p>
      </section>

      <section>
        <h2>5. Sharing of Information</h2>
        <p>
          We do not sell your personal information. We may share information
          with trusted third parties, such as payroll processors, accounting
          software providers, or government agencies, only where necessary to
          deliver the services you&rsquo;ve engaged us for or where required
          by law.
        </p>
      </section>

      <section>
        <h2>6. Data Security</h2>
        <p>
          We take reasonable administrative and technical measures to protect
          the information you share with us. However, no method of
          transmission or storage is completely secure, and we cannot
          guarantee absolute security.
        </p>
      </section>

      <section>
        <h2>7. Your Choices</h2>
        <p>
          You may contact us at any time to ask what information we hold
          about you, request corrections, or ask that we delete information
          that is not required for legal, tax, or contractual recordkeeping
          purposes.
        </p>
      </section>

      <section>
        <h2>8. Children&rsquo;s Privacy</h2>
        <p>
          Our services are intended for business owners and are not directed
          to individuals under the age of 18. We do not knowingly collect
          information from children.
        </p>
      </section>

      <section>
        <h2>9. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. The
          &ldquo;Last updated&rdquo; date at the top of this page reflects
          the most recent revision.
        </p>
      </section>

      <section>
        <h2>10. Contact Us</h2>
        <p>
          If you have questions about this Privacy Policy, please contact us
          at{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-brand-600 underline">
            {CONTACT.email}
          </a>{" "}
          or {CONTACT.phone}.
        </p>
      </section>
    </LegalPageLayout>
  );
}
