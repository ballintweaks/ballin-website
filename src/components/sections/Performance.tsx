"use client";

import { motion } from "framer-motion";
import { SectionTag } from "@/components/ui/SectionTag";
import { RevealText } from "@/components/ui/RevealText";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedLineChart } from "@/components/ui/AnimatedLineChart";
import { RadialGauge } from "@/components/ui/RadialGauge";
import { AnimatedProgressBar } from "@/components/ui/AnimatedProgressBar";
import { AnimatedGrid } from "@/components/effects/AnimatedGrid";

const SUB_METRICS = [
  { label: "Frame Time Consistency", value: 94 },
  { label: "Network Stability", value: 97 },
  { label: "Aim Precision", value: 91 },
  { label: "System Optimization", value: 98 },
];

export function Performance() {
  return (
    <section id="performance" className="relative py-32">
      <AnimatedGrid className="opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTag>Performance Dashboard</SectionTag>
          <RevealText
            as="h2"
            text="See The Difference In Real Time"
            className="mx-auto mt-6 justify-center font-display text-4xl font-bold text-white sm:text-5xl"
          />
          <p className="mt-5 text-lg text-subtext">
            Live telemetry from an optimized setup — this is what a Ballin Tweaks install feels
            like every single match.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16"
        >
          <GlassCard glowBorder strong className="p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
              <div className="glass rounded-2xl p-5">
                <AnimatedLineChart label="FPS" color="secondary" min={110} max={240} seed={192} />
              </div>
              <div className="glass rounded-2xl p-5">
                <AnimatedLineChart
                  label="Latency"
                  unit="ms"
                  color="accent"
                  min={8}
                  max={40}
                  seed={17}
                  invertTrend
                />
              </div>
              <div className="glass rounded-2xl p-5">
                <AnimatedLineChart
                  label="Input Delay"
                  unit="ms"
                  color="success"
                  min={1}
                  max={9}
                  seed={3.4}
                  decimals={1}
                  invertTrend
                />
              </div>
              <div className="glass flex items-center justify-center rounded-2xl p-5">
                <RadialGauge label="Optimization Score" value={96} size={140} />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-white/10 pt-10 sm:grid-cols-2">
              {SUB_METRICS.map((metric, index) => (
                <AnimatedProgressBar
                  key={metric.label}
                  label={metric.label}
                  value={metric.value}
                  delay={index * 0.1}
                  color={index % 2 === 0 ? "from-accent to-accent-secondary" : "from-accent-secondary to-success"}
                />
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
