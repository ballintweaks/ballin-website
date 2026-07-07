import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { CONTACT_EMAIL, DISCORD_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Refund Policy | Ballin Tweaks",
  description: "Our refund policy for digital tweak packs and settings guides.",
};

export default function RefundPolicyPage() {
  return (
    <LegalLayout title="Refund Policy" updated="July 6, 2026">
      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">1. Digital Products</h2>
        <p>
          All Ballin Tweaks products are delivered digitally and instantly upon purchase. Because
          of the instant, digital nature of these products, all sales are generally final once the
          files have been downloaded.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">2. When We Offer Refunds</h2>
        <p>
          If you follow our step-by-step installation guide and do not see any measurable
          improvement within 24 hours of installing your tweak pack, contact our support team —
          we will work with you to fix the setup, and issue a refund if we&apos;re unable to
          resolve the issue.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">3. Duplicate or Accidental Purchases</h2>
        <p>
          If you were accidentally charged twice for the same product, reach out and we will
          refund the duplicate charge in full.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">4. How to Request a Refund</h2>
        <p>
          Email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent-secondary hover:text-white">
            {CONTACT_EMAIL}
          </a>{" "}
          or open a ticket in our{" "}
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="text-accent-secondary hover:text-white">
            Discord
          </a>{" "}
          with your order number and platform. Our team typically responds within a few hours.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">5. Non-Refundable Cases</h2>
        <p>
          Refunds will not be issued for change-of-mind purchases, or where the installation guide
          was not followed. Bundle purchases are refunded as a whole, not per individual pack
          within the bundle.
        </p>
      </section>
    </LegalLayout>
  );
}
