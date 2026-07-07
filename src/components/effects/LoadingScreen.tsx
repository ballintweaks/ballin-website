"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (100 - prev) * 0.18 + 1.5;
        if (next >= 100) {
          clearInterval(interval);
          return 100;
        }
        return next;
      });
    }, 90);

    const timeout = setTimeout(() => {
      setIsDone(true);
      document.documentElement.style.overflow = "";
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-background"
          exit={{ opacity: 0, filter: "blur(20px)" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
          <motion.div
            className="relative font-display text-3xl font-bold tracking-[0.3em] text-white sm:text-4xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            BALLIN <span className="text-accent-secondary text-glow">TWEAKS</span>
          </motion.div>

          <div className="relative h-[3px] w-64 overflow-hidden rounded-full bg-white/10 sm:w-80">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-accent to-accent-secondary shadow-[0_0_12px_2px_rgba(0,212,255,0.7)]"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: "linear" }}
            />
          </div>

          <motion.span
            className="font-mono text-xs tracking-[0.4em] text-subtext"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {Math.min(Math.round(progress), 100)}%
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
