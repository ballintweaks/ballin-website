"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Gamepad2, Layers, Settings2, Target } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { Ribbon } from "@/components/ui/Ribbon";
import type { Product } from "@/types";

const CATEGORY_ICON: Record<string, typeof Gamepad2> = {
  Console: Gamepad2,
  Bundle: Layers,
  Specialty: Target,
  Settings: Settings2,
};

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const Icon = CATEGORY_ICON[product.category] ?? Gamepad2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <TiltCard max={6} className="h-full">
        <GlassCard
          glowBorder={product.popular}
          className="group relative flex h-full flex-col overflow-hidden p-5 transition-colors duration-300 hover:bg-white/[0.03]"
        >
          {product.badge && <Ribbon>{product.badge}</Ribbon>}

          <div className="relative mb-5 flex h-36 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-card-hover via-card to-background">
            <div className="absolute inset-0 bg-grid opacity-40" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,168,255,0.25),transparent_70%)] transition-transform duration-500 group-hover:scale-125" />
            <Icon className="relative z-10 size-12 text-accent-secondary/80 transition-transform duration-500 group-hover:scale-110" />
          </div>

          <div className="mb-2 flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-semibold text-white">{product.name}</h3>
            <span className="whitespace-nowrap font-display text-lg font-bold text-accent-secondary">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <p className="mb-6 flex-1 text-sm leading-relaxed text-subtext">{product.description}</p>

          <GlowButton
            href={product.href}
            variant={product.popular ? "primary" : "secondary"}
            className="w-full justify-center"
            fullWidth
            icon={<ArrowUpRight className="size-4" />}
          >
            Buy Now
          </GlowButton>
        </GlassCard>
      </TiltCard>
    </motion.div>
  );
}
