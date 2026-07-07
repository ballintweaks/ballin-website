"use client";

import { motion } from "framer-motion";
import { SectionTag } from "@/components/ui/SectionTag";
import { RevealText } from "@/components/ui/RevealText";
import { GlassCard } from "@/components/ui/GlassCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { FEATURES } from "@/lib/data";

export function WhyChooseUs() {
  return (
    <section id="features" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTag>Why Choose Us</SectionTag>
          <RevealText
            as="h2"
            text="Every Edge, Engineered In"
            className="mx-auto mt-6 justify-center font-display text-4xl font-bold text-white sm:text-5xl"
          />
          <p className="mt-5 text-lg text-subtext">
            We obsess over the details that separate a good match from a winning one.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard max={8}>
                <GlassCard className="group flex h-full flex-col gap-4 p-6 transition-colors duration-300 hover:bg-white/[0.03]">
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-secondary/10 text-accent-secondary transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <feature.icon className="size-6" />
                    <div className="absolute inset-0 animate-glow-pulse rounded-xl bg-accent-secondary/20 blur-md" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-subtext">{feature.description}</p>
                </GlassCard>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
