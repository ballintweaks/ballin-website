"use client";

import { motion } from "framer-motion";

export function LoadingScreen() {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-background motion-reduce:hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="font-display text-3xl font-bold tracking-[0.3em] text-white sm:text-4xl"
        initial={{ scale: 1.2 }}
        animate={{ scale: 0.9 }}
        transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
      >
        BALLIN <span className="text-accent-secondary text-glow">TWEAKS</span>
      </motion.div>
    </motion.div>
  );
}
