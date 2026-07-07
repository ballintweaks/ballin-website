"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useCountUp } from "@/hooks/useCountUp";

interface RadialGaugeProps {
  value: number;
  label: string;
  size?: number;
}

export function RadialGauge({ value, label, size = 160 }: RadialGaugeProps) {
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });
  const countRef = useCountUp(isInView ? value : 0, { duration: 1.8 });

  return (
    <div ref={containerRef} className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={10}
            fill="none"
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="url(#gaugeGradient)"
            strokeWidth={10}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{
              strokeDashoffset: isInView ? circumference - (value / 100) * circumference : circumference,
            }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ filter: "drop-shadow(0 0 8px rgba(0,212,255,0.6))" }}
          />
          <defs>
            <linearGradient id="gaugeGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00A8FF" />
              <stop offset="100%" stopColor="#00FF88" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-3xl font-bold text-white">
            <span ref={countRef}>0</span>
            <span className="text-lg text-accent-secondary">%</span>
          </span>
        </div>
      </div>
      <span className="font-mono text-xs uppercase tracking-[0.25em] text-subtext">{label}</span>
    </div>
  );
}
