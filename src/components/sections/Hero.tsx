"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaDiscord } from "react-icons/fa";
import { ChevronDown } from "lucide-react";
import { AuroraBackground } from "@/components/effects/AuroraBackground";
import { StarField } from "@/components/three/StarField";
import { ParticleField } from "@/components/effects/ParticleField";
import { SectionTag } from "@/components/ui/SectionTag";
import { RevealText } from "@/components/ui/RevealText";
import { GlowButton } from "@/components/ui/GlowButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { AnimatedLineChart } from "@/components/ui/AnimatedLineChart";
import { HeroOrb } from "@/components/three/HeroOrb";
import { STATS, DISCORD_URL } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-start overflow-hidden pt-20 pb-16 sm:pt-28 sm:pb-24 lg:pt-32"
    >
      <div className="absolute inset-0 opacity-70">
        <StarField />
      </div>
      <AuroraBackground />
      <ParticleField count={50} />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-x-8 gap-y-6 px-4 sm:gap-y-8 sm:px-6 lg:grid-cols-2 lg:gap-y-12">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0} className="text-center lg:col-span-2">
          <div className="mb-3 flex items-center justify-center sm:mb-5 gap-3 sm:gap-4">
            <Image
              src="/ballin-logo.jpg"
              alt=""
              width={56}
              height={56}
              className="size-10 shrink-0 rounded-xl object-cover sm:size-14"
            />
            <p className="font-display text-3xl font-bold leading-tight tracking-wide text-white sm:text-5xl">
              Ballins <span className="text-accent-secondary">Tweaks</span>
            </p>
          </div>
          <SectionTag>Pro Performance Tweaks</SectionTag>
        </motion.div>

        <div>
          <RevealText
            as="h1"
            text="Elevate Your Fortnite Performance"
            className="mt-1 max-w-xl font-display text-4xl sm:mt-6 font-bold leading-[1.05] text-white sm:text-6xl"
            wordClassName="text-gradient"
            delay={0.2}
          />

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-4 max-w-lg text-base sm:mt-6 sm:text-lg leading-relaxed text-subtext"
          >
            Professional tweaks built for competitive Fortnite players looking for lower input
            delay, smoother gameplay, higher FPS, better aim, and maximum consistency.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-6 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4"
          >
            <GlowButton href="#products" size="lg">
              Shop Now
            </GlowButton>
            <GlowButton href={DISCORD_URL} variant="secondary" size="lg" icon={<FaDiscord className="size-4" />}>
              Join Discord
            </GlowButton>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="mt-6 grid max-w-lg grid-cols-3 gap-3 border-t border-white/10 pt-4 sm:mt-10 sm:gap-4 sm:pt-6"
          >
            {STATS.map((stat) => (
              <div key={stat.id}>
                <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1 text-xs uppercase tracking-widest text-subtext">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.figure
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
          className="relative min-w-0 overflow-hidden rounded-2xl border border-accent-secondary/60 bg-[#080810] shadow-[0_0_30px_5px_rgba(0,168,255,0.42)]"
        >
          <video
            aria-label="Ballin Tweaks performance preview"
            src="/hero-performance-clip.mp4"
            preload="auto"
            autoPlay
            muted
            loop
            playsInline
            className="pointer-events-none block aspect-video w-full bg-black object-contain"
          />
        </motion.figure>

        <motion.div
          className="mx-auto w-full min-w-0 max-w-4xl lg:col-span-2"
          initial={{ opacity: 0, x: 40, rotateY: -8 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <TiltCard max={6}>
            <GlassCard glowBorder strong className="relative p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 opacity-80">
                <HeroOrb />
              </div>

              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    Live Performance
                  </p>
                  <p className="font-mono text-xs text-subtext">Real-time optimization feed</p>
                </div>
                <div className="glass flex items-center gap-2 rounded-full px-3 py-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-success">
                    Online
                  </span>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-6">
                <AnimatedLineChart
                  label="FPS"
                  color="secondary"
                  min={110}
                  max={240}
                  seed={188}
                  decimals={0}
                />
                <AnimatedLineChart
                  label="Ping"
                  unit="ms"
                  color="accent"
                  min={8}
                  max={40}
                  seed={16}
                  decimals={0}
                  invertTrend
                />
                <AnimatedLineChart
                  label="Input Delay"
                  unit="ms"
                  color="success"
                  min={1}
                  max={9}
                  seed={3.2}
                  decimals={1}
                  invertTrend
                />
              </div>
            </GlassCard>
          </TiltCard>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 hidden sm:flex -translate-x-1/2 flex-col items-center gap-2 text-subtext"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="size-4" />
      </motion.div>
    </section>
  );
}
