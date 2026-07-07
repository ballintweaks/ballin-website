"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedProgressBarProps {
  label: string;
  value: number;
  displayValue?: string;
  color?: string;
  delay?: number;
  className?: string;
}

export function AnimatedProgressBar({
  label,
  value,
  displayValue,
  color = "from-accent to-accent-secondary",
  delay = 0,
  className,
}: AnimatedProgressBarProps) {
  return (
    <div className={cn("w-full", className)}>
      <div className="mb-2 flex items-center justify-between font-mono text-xs text-subtext">
        <span>{label}</span>
        <span className="text-white">{displayValue ?? `${value}%`}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          className={cn("h-full rounded-full bg-gradient-to-r", color)}
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay }}
        />
      </div>
    </div>
  );
}
