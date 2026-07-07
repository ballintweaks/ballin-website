"use client";

import { useEffect, useId, useState } from "react";
import { motion } from "framer-motion";
import { nextValue, smoothPath, valuesToPoints } from "@/lib/chart";
import { cn } from "@/lib/utils";

interface AnimatedLineChartProps {
  label: string;
  unit?: string;
  color?: "accent" | "success" | "secondary";
  min: number;
  max: number;
  seed: number;
  points?: number;
  maxDelta?: number;
  decimals?: number;
  height?: number;
  invertTrend?: boolean;
}

const COLOR_MAP = {
  accent: { stroke: "#00A8FF", from: "rgba(0,168,255,0.35)" },
  secondary: { stroke: "#00D4FF", from: "rgba(0,212,255,0.35)" },
  success: { stroke: "#00FF88", from: "rgba(0,255,136,0.3)" },
};

const WIDTH = 300;

export function AnimatedLineChart({
  label,
  unit = "",
  color = "accent",
  min,
  max,
  seed,
  points = 14,
  maxDelta,
  decimals = 0,
  height = 90,
  invertTrend = false,
}: AnimatedLineChartProps) {
  const gradientId = useId();
  const [values, setValues] = useState<number[]>(() => Array.from({ length: points }, () => seed));

  useEffect(() => {
    const delta = maxDelta ?? (max - min) * 0.12;
    const interval = setInterval(() => {
      setValues((prev) => {
        const next = prev.slice(1);
        next.push(nextValue(prev[prev.length - 1], min, max, delta));
        return next;
      });
    }, 1400);
    return () => clearInterval(interval);
  }, [min, max, maxDelta]);

  const chartPoints = valuesToPoints(values, WIDTH, height, min, max);
  const linePath = smoothPath(chartPoints);
  const areaPath = `${linePath} L ${WIDTH},${height} L 0,${height} Z`;
  const current = values[values.length - 1];
  const prevValue = values[values.length - 2] ?? current;
  const isUp = current >= prevValue;
  const trendGood = invertTrend ? !isUp : isUp;
  const palette = COLOR_MAP[color];

  return (
    <div className="w-full">
      <div className="mb-1 flex items-end justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-subtext">{label}</span>
        <span className="flex items-baseline gap-1 font-display text-xl font-bold text-white">
          {current.toFixed(decimals)}
          <span className="text-xs font-normal text-subtext">{unit}</span>
          <span className={cn("ml-1 text-xs", trendGood ? "text-success" : "text-red-400")}>
            {isUp ? "↑" : "↓"}
          </span>
        </span>
      </div>
      <svg
        viewBox={`0 0 ${WIDTH} ${height}`}
        preserveAspectRatio="none"
        className="h-20 w-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.from} />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill={`url(#${gradientId})`} style={{ transition: "d 1s ease" }} />
        <motion.path
          d={linePath}
          fill="none"
          stroke={palette.stroke}
          strokeWidth={2}
          strokeLinecap="round"
          style={{ transition: "d 1s ease" }}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
        <circle
          cx={chartPoints[chartPoints.length - 1]?.x}
          cy={chartPoints[chartPoints.length - 1]?.y}
          r={3.5}
          fill={palette.stroke}
          style={{ transition: "cx 1s ease, cy 1s ease" }}
        >
          <animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}
