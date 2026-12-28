import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy: Data We Collect, Use and Share",
  description: `Read how ${site.name} collects, uses, shares and protects personal information submitted through this website, and the privacy choices available to you.`,
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy" updated="December 5, 2026">
      <p>
        This Privacy Policy explains how {site.legalName} (&quot;we&quot;, &quot;us&quot;) collects, uses and shares
        information when you visit this website or contact us. It does not cover data we process on behalf of clients
        under a services agreement, which is governed by that agreement.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Information you provide:</strong> name, company, email, phone number and details you share in our contact
          form or by email.
        </li>
        <li>
          <strong>Usage information:</strong> standard log data such as IP address, browser type, pages visited and
          referring URLs, collected through our hosting provider and any analytics tools we use.
        </li>
      </ul>
      <h2>How we use information</h2>
      <ul>
        <li>To respond to inquiries and prepare proposals.</li>
        <li>To operate, secure and improve this website.</li>
        <li>To send information you request about our services. You can opt out at any time.</li>
        <li>To comply with legal obligations.</li>
      </ul>
      <h2>How we share information</h2>
      <p>
        We do not sell personal information. We share it only with service providers that help us operate our business
        (for example hosting, email and CRM providers) under confidentiality obligations, or when required by law.
      </p>
      <h2>Data retention and security</h2>
      <p>
        We keep inquiry information only as long as needed for the purposes above and use reasonable administrative,
        technical and physical safeguards to protect it.
      </p>
      <h2>Your choices and rights</h2>
      <p>
        Depending on where you live, you may have rights to access, correct or delete your personal information, or to opt
        out of certain processing. To make a request, contact us through our{" "}
        <a href="/contact">contact page</a>
        {site.email ? (
          <>
            {" "}or at <a href={`mailto:${site.email}`}>{site.email}</a>
          </>
        ) : null}
        .
      </p>
      <h2>Changes</h2>
      <p>We may update this policy from time to time. The &quot;last updated&quot; date above shows when it last changed.</p>
    </LegalPage>
  );
}
