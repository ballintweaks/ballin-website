"use client";

import { useEffect, useState, type ReactNode } from "react";
import { SmoothScrollProvider } from "@/components/effects/SmoothScrollProvider";
import { CursorGlow } from "@/components/effects/CursorGlow";
import { AnimatedGrid } from "@/components/effects/AnimatedGrid";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      <CursorGlow />
      <div aria-hidden className="noise-overlay" />
      <AnimatedGrid className="fixed opacity-25" />
      <div className="relative z-10">{children}</div>
      <PurchaseDemo />
    </SmoothScrollProvider>
  );
}
function PurchaseDemo() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showTimer = window.setTimeout(() => setVisible(true), 6000);
    const hideTimer = window.setTimeout(() => setVisible(false), 12000);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-4 z-50 sm:inset-x-auto sm:left-5">
      {visible && (
        <div className="max-w-sm rounded-xl border border-accent-secondary/30 bg-background px-4 py-3 shadow-lg">
          <p className="text-xs font-semibold text-accent-secondary">Demo purchase notification</p>
          <p className="mt-1 text-sm text-white">Example: A customer bought Premium Tweaker.</p>
        </div>
      )}
    </div>
  );
}
