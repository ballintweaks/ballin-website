"use client";

import type { ReactNode } from "react";
import { SmoothScrollProvider } from "@/components/effects/SmoothScrollProvider";
import { CursorGlow } from "@/components/effects/CursorGlow";
import { LoadingScreen } from "@/components/effects/LoadingScreen";
import { AnimatedGrid } from "@/components/effects/AnimatedGrid";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      <LoadingScreen />
      <CursorGlow />
      <div aria-hidden className="noise-overlay" />
      <AnimatedGrid className="fixed opacity-25" />
      <div className="relative z-10">{children}</div>
    </SmoothScrollProvider>
  );
}
