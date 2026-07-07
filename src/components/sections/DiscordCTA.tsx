"use client";

import { motion } from "framer-motion";
import { FaDiscord } from "react-icons/fa";
import { Users, Sparkles, Headset as HeadsetIcon } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { RevealText } from "@/components/ui/RevealText";
import { DISCORD_URL } from "@/lib/data";

const PERKS = [
  { icon: Users, label: "1000+ active members" },
  { icon: Sparkles, label: "Early access to new tweaks" },
  { icon: HeadsetIcon, label: "Direct line to support" },
];

export function DiscordCTA() {
  return (
    <section id="discord" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <GlassCard glowBorder strong className="relative overflow-hidden px-8 py-16 text-center sm:px-16">
            <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 animate-glow-pulse rounded-full bg-accent/25 blur-3xl" />

            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-secondary shadow-[0_0_40px_rgba(0,168,255,0.5)]">
              <FaDiscord className="size-8 text-[#03040a]" />
            </div>

            <RevealText
              as="h2"
              text="Join The Ballin Tweaks Community"
              className="mx-auto mt-8 justify-center font-display text-3xl font-bold text-white sm:text-5xl"
            />

            <p className="relative mx-auto mt-5 max-w-xl text-lg text-subtext">
              Get instant support, exclusive drops, and settings straight from the team behind
              every tweak pack.
            </p>

            <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
              <GlowButton href={DISCORD_URL} size="lg" icon={<FaDiscord className="size-4" />}>
                Join Discord
              </GlowButton>
              <GlowButton href="#products" variant="secondary" size="lg">
                Shop Now
              </GlowButton>
            </div>

            <div className="relative mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-white/10 pt-8">
              {PERKS.map((perk) => (
                <div key={perk.label} className="flex items-center gap-2 text-sm text-subtext">
                  <perk.icon className="size-4 text-accent-secondary" />
                  {perk.label}
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
