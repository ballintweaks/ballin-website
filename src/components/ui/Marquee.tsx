"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
  speedClassName?: string;
}

export function Marquee({
  children,
  reverse = false,
  pauseOnHover = true,
  className,
  speedClassName = "animate-marquee",
}: MarqueeProps) {
  return (
    <div className={cn("group flex w-full overflow-hidden mask-fade-x", className)}>
      <div
        className={cn(
          "flex min-w-full shrink-0 items-stretch gap-6",
          reverse ? "animate-marquee-reverse" : speedClassName,
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
      >
        {children}
      </div>
      <div
        aria-hidden
        className={cn(
          "flex min-w-full shrink-0 items-stretch gap-6",
          reverse ? "animate-marquee-reverse" : speedClassName,
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
      >
        {children}
      </div>
    </div>
  );
}
