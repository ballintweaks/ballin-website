import Link from "next/link";
import { FaDiscord, FaTiktok, FaYoutube, FaXTwitter } from "react-icons/fa6";
import { SOCIAL_LINKS } from "@/lib/data";

const FOOTER_LINKS = {
  Products: [
    { label: "Console Tweaks", href: "#products" },
    { label: "Bundles", href: "#products" },
    { label: "Specialty Packs", href: "#products" },
  ],
  Support: [
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
    { label: "Discord", href: SOCIAL_LINKS.discord },
  ],
  Legal: [
    { label: "Terms of Service", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
};

const SOCIALS = [
  { icon: FaDiscord, href: SOCIAL_LINKS.discord, label: "Discord" },
  { icon: FaTiktok, href: SOCIAL_LINKS.tiktok, label: "TikTok" },
  { icon: FaYoutube, href: SOCIAL_LINKS.youtube, label: "YouTube" },
  { icon: FaXTwitter, href: SOCIAL_LINKS.twitter, label: "Twitter" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 pt-20">
      <div className="mx-auto max-w-7xl px-6 pb-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="#home" className="flex items-center gap-2" data-cursor-pointer>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-secondary shadow-[0_0_18px_rgba(0,168,255,0.6)]">
                <span className="font-display text-sm font-black text-[#03040a]">B</span>
              </span>
              <span className="font-display text-lg font-bold tracking-wide text-white">
                BALLIN <span className="text-accent-secondary">TWEAKS</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-subtext">
              Professional performance tweaks for competitive Fortnite players — built for lower
              input delay, higher FPS, and total consistency.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  data-cursor-pointer
                  className="glass flex h-10 w-10 items-center justify-center rounded-full text-subtext transition-all duration-300 hover:-translate-y-1 hover:text-accent-secondary hover:shadow-[0_0_20px_rgba(0,212,255,0.35)]"
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-white">
                {title}
              </h4>
              <ul className="mt-5 flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-sm text-subtext transition-colors hover:text-accent-secondary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-subtext sm:flex-row">
          <p>© {new Date().getFullYear()} Ballin Tweaks. All rights reserved.</p>
          <p>Not affiliated with Epic Games, Sony, or Microsoft.</p>
        </div>
      </div>
    </footer>
  );
}
