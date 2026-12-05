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
      <ProductNotice />
    </SmoothScrollProvider>
  );
}
function ProductNotice() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hideTimer = window.setTimeout(() => setVisible(false), 6000);
    return () => {
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex justify-center">
      {visible && (
        <div className="max-w-sm rounded-xl border border-accent-secondary/30 bg-background px-4 py-3 shadow-lg">
          <p className="text-sm font-semibold text-accent-secondary sm:text-base">
            Trevor bought Ballins Premium Tweaker for $20.00
          </p>
        </div>
      )}
    </div>
  );
}
