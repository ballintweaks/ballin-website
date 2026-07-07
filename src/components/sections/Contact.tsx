"use client";

import { motion } from "framer-motion";
import { FaDiscord } from "react-icons/fa";
import { Clock, Mail } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { SectionTag } from "@/components/ui/SectionTag";
import { RevealText } from "@/components/ui/RevealText";
import { CONTACT_EMAIL, DISCORD_URL } from "@/lib/data";

const CHANNELS = [
  {
    icon: FaDiscord,
    title: "Discord Support",
    description: "Fastest way to reach us — live help from the team, day or night.",
    href: DISCORD_URL,
    cta: "Open Discord",
  },
  {
    icon: Mail,
    title: "Email",
    description: "For order issues, refunds, or anything else.",
    href: `mailto:${CONTACT_EMAIL}`,
    cta: CONTACT_EMAIL,
  },
  {
    icon: Clock,
    title: "Response Time",
    description: "Our team typically responds within a few hours, 24/7.",
    href: null,
    cta: "Always online",
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTag>Contact</SectionTag>
          <RevealText
            as="h2"
            text="We're Here To Help"
            className="mx-auto mt-6 justify-center font-display text-4xl font-bold text-white sm:text-5xl"
          />
          <p className="mt-5 text-lg text-subtext">
            Questions before you buy, or need a hand after? Reach the team any way you like.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {CHANNELS.map((channel, index) => (
            <motion.div
              key={channel.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard max={6}>
                <GlassCard className="group flex h-full flex-col items-center gap-4 p-8 text-center transition-colors duration-300 hover:bg-white/[0.03]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-secondary/10 text-accent-secondary transition-transform duration-500 group-hover:scale-110">
                    <channel.icon className="size-6" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{channel.title}</h3>
                  <p className="text-sm leading-relaxed text-subtext">{channel.description}</p>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      target={channel.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      data-cursor-pointer
                      className="mt-auto text-sm font-semibold text-accent-secondary transition-colors hover:text-white"
                    >
                      {channel.cta} →
                    </a>
                  ) : (
                    <span className="mt-auto text-sm font-semibold text-success">{channel.cta}</span>
                  )}
                </GlassCard>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
