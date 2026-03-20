import { createMetadata } from "@/lib/metadata";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy for psyite.dev — how we handle your data, what we collect, and your rights.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Section className="max-w-3xl">
      <Heading tag="h1" eyebrow="Legal">
        Privacy Policy
      </Heading>

      <p className="mt-4 text-sm text-[#7A7A7A]">
        Last updated: March 19, 2026
      </p>

      <div className="mt-12 space-y-10 text-[#CFCFCF] leading-relaxed">
        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">
            Information We Collect
          </h2>
          <p>
            When you use the contact form on this site, we collect the
            information you voluntarily provide — your name, email address, and
            message content. We do not collect any data beyond what you
            explicitly submit.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">
            How We Use Your Information
          </h2>
          <p>
            The information collected through the contact form is used solely to
            respond to your inquiry. Your email address will only be used to
            reply to your message and will not be added to any mailing list or
            used for marketing purposes unless you explicitly opt in.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">
            Cookies &amp; Tracking
          </h2>
          <p>
            This website does not use cookies, analytics trackers, or any
            third-party tracking scripts. We do not track your browsing behavior
            or collect any usage data.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">
            Third-Party Data Sharing
          </h2>
          <p>
            We do not sell, trade, or share your personal information with any
            third parties. Your data stays between you and us.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">
            Data Retention
          </h2>
          <p>
            Contact form submissions are retained only as long as necessary to
            address your inquiry. You may request deletion of your data at any
            time by reaching out via email.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">
            Your Rights
          </h2>
          <p>
            You have the right to request access to, correction of, or deletion
            of any personal data we hold about you. To exercise these rights,
            please contact us through the information provided on our contact
            page.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">
            Changes to This Policy
          </h2>
          <p>
            We may update this privacy policy from time to time. Any changes
            will be reflected on this page with an updated revision date. Your
            continued use of the site after any modifications constitutes
            acceptance of the updated policy.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">Contact</h2>
          <p>
            If you have any questions about this privacy policy, please reach
            out through our{" "}
            <a
              href="/contact"
              className="text-white underline underline-offset-4 hover:text-[#EAEAEA]"
            >
              contact page
            </a>
            .
          </p>
        </div>
      </div>
    </Section>
  );
}
