import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Ascending Heavens",
  description:
    "Learn how Ascending Heavens collects, uses, stores, and protects information submitted through our website and enquiry forms.",
  alternates: { canonical: "/privacy-policy" },
};

const updated = "19 October 2026";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-6 pb-24 pt-32 text-white md:px-10">
      <article className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
        >
          ← Back to home
        </Link>

        <p className="mt-10 font-mono-ui text-xs uppercase tracking-[0.22em] text-white/45">
          Legal
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-6xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-white/50">Last updated: {updated}</p>

        <div className="mt-10 space-y-9 text-[15px] leading-7 text-white/70">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">1. Introduction</h2>
            <p>
              Ascending Heavens (“we”, “us”, or “our”) provides product engineering and
              software development services, including web application development,
              backend engineering, AI integration, and data infrastructure. This policy
              explains how information is handled when you visit ascending-heavens.com,
              submit an enquiry, or contact us through channels linked from our website.
            </p>
            <p className="mt-3">
              We aim to handle personal information responsibly and in accordance with
              applicable Indian data protection and privacy laws. This page is general
              information about our practices and is not legal advice.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">2. Information We Collect</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong className="text-white">Information you provide:</strong> name,
                email address, company name, website URL, project details, and other
                information you choose to include in an enquiry or contact form.
              </li>
              <li>
                <strong className="text-white">Technical information:</strong> information
                that may be recorded by hosting infrastructure or analytics tools, such
                as browser and device details, pages visited, approximate location
                inferred from network information, referral URLs, and timestamps.
                The exact information depends on which services are enabled.
              </li>
              <li>
                <strong className="text-white">Communications:</strong> messages you send
                us by email, phone, WhatsApp, or other contact channels, including
                information needed to respond to your request.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">3. How We Use Information</h2>
            <p>We may use submitted information to:</p>
            <ul className="mt-2 list-disc space-y-2 pl-6">
              <li>Respond to enquiries and requests for a consultation or project call.</li>
              <li>Understand your requirements and prepare proposals, estimates, or agreements.</li>
              <li>Communicate with you about the enquiry you submitted.</li>
              <li>Operate, secure, maintain, and improve our website and services.</li>
              <li>Meet applicable legal, accounting, and regulatory obligations.</li>
            </ul>
            <p className="mt-3">
              We do not intend to use enquiry information for unrelated purposes without
              an appropriate basis or notice where required by law.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">4. Enquiry Forms and Consent</h2>
            <p>
              When you submit a form, the information is sent to the website&apos;s
              configured contact endpoint and any service used by that endpoint to
              process or deliver the enquiry. Please do not submit passwords, payment
              card details, sensitive personal information, or confidential credentials
              through a general enquiry form.
            </p>
            <p className="mt-3">
              Where a form includes a consent checkbox, it records your agreement to be
              contacted about the enquiry. You can ask us to stop follow-up contact at
              any time, subject to applicable legal requirements.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">5. Cookies, Fonts, and Analytics</h2>
            <p>
              The website may load fonts or other assets from third-party providers and
              may use analytics or campaign measurement tools if configured. Those
              providers may receive technical information such as your IP address or
              browser data when your browser requests their resources. The use of
              cookies depends on the services enabled on the site and your browser
              settings. Check your browser settings to manage cookies.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">6. Service Providers and Sharing</h2>
            <p>
              We may use service providers for website hosting, infrastructure,
              analytics, form delivery, email, scheduling, or communications. They may
              process information on our behalf to provide their services. The specific
              providers depend on the website configuration and may change over time.
            </p>
            <p className="mt-3">
              We do not sell personal information. We may also disclose information
              where reasonably necessary to comply with law, respond to valid legal
              process, protect rights and safety, or act with your direction or consent.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">7. Retention and Security</h2>
            <p>
              We retain enquiry and project information for as long as reasonably
              necessary to respond, manage a business relationship, maintain appropriate
              records, and meet legal obligations. Retention periods depend on the
              nature of the information and the circumstances.
            </p>
            <p className="mt-3">
              We use reasonable measures intended to protect information, but no
              internet transmission or storage system can be guaranteed to be completely
              secure.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">8. Your Choices and Requests</h2>
            <p>
              Subject to applicable law, you may contact us to request access to,
              correction of, or deletion of personal information you have submitted, or
              to withdraw consent for further contact. We may need to retain certain
              records where legally required or where a legitimate business record must
              be maintained.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">9. Children&apos;s Privacy</h2>
            <p>
              Our services are directed at businesses and people acting in a
              professional capacity. Our enquiry forms are not intended for children,
              and we do not knowingly seek to collect children&apos;s personal information
              through them.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">10. Changes to This Policy</h2>
            <p>
              We may update this policy as our website, services, or legal obligations
              change. The updated date at the top of this page indicates when this
              version was last revised. Please review this page periodically.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">11. Contact Us</h2>
            <p>
              For privacy-related questions or requests, contact Ascending Heavens
              through the contact options on our website.
            </p>
            <p className="mt-3">
              <Link href="/#contact" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">
                Contact Ascending Heavens
              </Link>
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
