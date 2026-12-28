import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service: Website Use and Liability",
  description: `The terms of service that govern your use of the ${site.name} website, including acceptable use, content disclaimers, intellectual property and liability.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" path="/terms" updated="December 5, 2026">
      <p>
        These Terms govern your use of this website operated by {site.legalName}. By using the site you agree to these
        Terms. Services we provide to clients are governed by separate written agreements.
      </p>
      <h2>Use of the website</h2>
      <p>
        You may use this website for lawful purposes only. You agree not to interfere with its operation, attempt to gain
        unauthorized access, or submit false information through our forms.
      </p>
      <h2>Content</h2>
      <p>
        Website content is provided for general information. It is not legal, compliance or financial advice. Pricing
        ranges and examples are illustrative; actual pricing is set out in a written proposal.
      </p>
      <h2>Intellectual property</h2>
      <p>
        The website, including its text, design and graphics, is owned by {site.legalName} or its licensors and is
        protected by intellectual property laws. You may not copy or reuse it without permission.
      </p>
      <h2>Disclaimers and limitation of liability</h2>
      <p>
        The website is provided &quot;as is&quot; without warranties of any kind. To the fullest extent permitted by law, we
        are not liable for any indirect or consequential damages arising from your use of the website.
      </p>
      <h2>Changes</h2>
      <p>We may update these Terms from time to time. Continued use of the site means you accept the updated Terms.</p>
      <h2>Contact</h2>
      <p>
        Questions about these Terms? Reach us through our <a href="/contact">contact page</a>.
      </p>
    </LegalPage>
  );
}
