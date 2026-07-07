"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/useMagnetic";

interface GlowButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  icon?: ReactNode;
  className?: string;
  fullWidth?: boolean;
}

export function GlowButton({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  className,
  fullWidth,
}: GlowButtonProps) {
  const magnetic = useMagnetic(0.25);
  const isExternal = href.startsWith("http");

  const content = (
    <motion.span
      whileTap={{ scale: 0.95 }}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-wide transition-colors duration-300",
        size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-sm",
        fullWidth && "w-full",
        variant === "primary" &&
          "bg-gradient-to-r from-accent to-accent-secondary text-[#03040a] shadow-[0_0_25px_rgba(0,168,255,0.45)] hover:shadow-[0_0_40px_rgba(0,212,255,0.65)]",
        variant === "secondary" &&
          "glass text-white hover:border-accent-secondary/60 hover:bg-white/[0.06]",
        variant === "ghost" && "text-subtext hover:text-white",
        className,
      )}
    >
      {variant === "primary" && (
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon}
      </span>
    </motion.span>
  );

  return (
    <motion.div
      ref={magnetic.ref}
      style={magnetic.style}
      {...magnetic.handlers}
      data-cursor-pointer
      className={cn("inline-block", fullWidth && "block w-full")}
    >
      {isExternal ? (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      ) : (
        <Link href={href}>{content}</Link>
      )}
    </motion.div>
  );
}
