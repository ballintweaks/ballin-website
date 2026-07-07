"use client";

import type { ReactNode } from "react";
import { motion, useMotionTemplate } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTilt } from "@/hooks/useTilt";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  max?: number;
  spotlight?: boolean;
}

export function TiltCard({ children, className, max = 8, spotlight = true }: TiltCardProps) {
  const { ref, style, glowX, glowY, handlers } = useTilt({ max });
  const background = useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, rgba(0,212,255,0.16), transparent 60%)`;

  return (
    <motion.div
      ref={ref}
      style={{ ...style, transformStyle: "preserve-3d" }}
      {...handlers}
      className={cn("group relative", className)}
    >
      {spotlight && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background }}
        />
      )}
      {children}
    </motion.div>
  );
}
