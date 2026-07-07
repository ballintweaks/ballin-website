"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}

const container = (stagger: number, delay: number) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

const word = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function RevealText({
  text,
  as = "h2",
  className,
  wordClassName,
  delay = 0,
  stagger = 0.08,
}: RevealTextProps) {
  const Component = motion[as] as typeof motion.h2;
  const words = text.split(" ");

  return (
    <Component
      className={cn("flex flex-wrap", className)}
      variants={container(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
    >
      {words.map((w, i) => (
        <span key={i} className="mr-[0.3em] overflow-hidden pb-1">
          <motion.span variants={word} className={cn("inline-block", wordClassName)}>
            {w}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}
