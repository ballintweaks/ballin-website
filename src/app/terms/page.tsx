import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { CONTACT_EMAIL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms of Service | Ballin Tweaks",
  description: "The terms that govern your use of Ballin Tweaks products and services.",
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" updated="July 6, 2026">
      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">1. Acceptance of Terms</h2>
        <p>
          By purchasing, downloading, or using any product sold by Ballin Tweaks (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;), you agree to be bound by these Terms of Service. If you do not agree,
          do not use our products or services.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">2. Product Access</h2>
        <p>
          All tweak packs, settings guides, and configuration files are delivered digitally
          through Payhip immediately after payment is confirmed. Access is licensed to the
          purchasing individual for personal use only and may not be resold, redistributed, or
          shared publicly.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">3. Nature of Our Products</h2>
        <p>
          Ballin Tweaks products consist exclusively of configuration guidance, in-game settings,
          and legitimate system/console-level setting recommendations. We do not provide, sell,
          or distribute cheats, hacks, exploits, or any software that modifies game files, memory,
          or network packets in violation of a game&apos;s terms of service.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">4. No Guarantee of Results</h2>
        <p>
          Performance improvements can vary based on hardware, network conditions, and platform.
          While our tweaks are built and tested to deliver meaningful improvements, we do not
          guarantee specific FPS, ping, or ranking outcomes.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">5. Account & Conduct</h2>
        <p>
          You are responsible for applying tweaks correctly and at your own discretion. Ballin
          Tweaks is not responsible for misconfiguration resulting from failure to follow the
          included setup guide.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">6. Changes to These Terms</h2>
        <p>
          We may update these Terms periodically. Continued use of our products after changes are
          posted constitutes acceptance of the updated Terms.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-lg font-semibold text-white">7. Contact</h2>
        <p>
          Questions about these Terms can be sent to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent-secondary hover:text-white">
            {CONTACT_EMAIL}
          </a>{" "}
          or through our Discord support server.
        </p>
      </section>
    </LegalLayout>
  );
}
