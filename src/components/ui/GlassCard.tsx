import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  glowBorder?: boolean;
  strong?: boolean;
}

export function GlassCard({ className, glowBorder, strong, children, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-reflection rounded-3xl",
        strong ? "glass-strong" : "glass",
        glowBorder && "glow-border",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
