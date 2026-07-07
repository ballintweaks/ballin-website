import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { CONTACT_EMAIL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy | Ballin Tweaks",
  description: "How Ballin Tweaks collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="July 6, 2026">
      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">1. Information We Collect</h2>
        <p>
          When you purchase a product, our payment processor (Payhip) collects your name, email
          address, and payment details to process your order. We do not directly store or process
          your payment card information.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">2. How We Use Your Information</h2>
        <p>
          We use your email address to deliver purchased products, respond to support requests,
          and send order-related communication. We do not sell or rent your personal information
          to third parties.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">3. Cookies & Analytics</h2>
        <p>
          Our website may use basic, privacy-respecting analytics to understand aggregate traffic
          patterns and improve the site experience. No personally identifying data is sold or
          shared as a result of this analytics use.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">4. Third-Party Services</h2>
        <p>
          Purchases are processed entirely through Payhip. Support and community interaction may
          occur through Discord. Each of these platforms maintains its own privacy policy
          governing the data you share with them directly.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">5. Data Retention</h2>
        <p>
          We retain order and support communication records only as long as necessary to provide
          support, honor refund requests, and comply with legal obligations.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">6. Your Rights</h2>
        <p>
          You may request access to, correction of, or deletion of your personal information at
          any time by contacting us directly.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">7. Contact</h2>
        <p>
          For privacy-related questions, reach us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent-secondary hover:text-white">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
