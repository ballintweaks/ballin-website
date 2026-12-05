"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { Ribbon } from "@/components/ui/Ribbon";
import type { Product } from "@/types";

export function ProductCard({ product, index }: { product: Product; index: number }) {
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
          className="group relative flex h-full flex-col overflow-hidden p-4 transition-colors sm:p-5 duration-300 hover:bg-white/[0.03]"
        >
          {product.badge && <Ribbon>{product.badge}</Ribbon>}

          <div className="relative mb-3 aspect-video overflow-hidden sm:mb-5 sm:aspect-[8/5] rounded-2xl bg-card">
            <Image
              src={`/product-${product.id}.jpg`}
              alt=""
              fill
              sizes="(min-width: 1280px) 353px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
            />
          </div>

          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 className="font-display text-lg font-semibold text-white">{product.name}</h3>
            <div className="flex shrink-0 items-baseline gap-2 whitespace-nowrap">
              <span className="font-display text-lg font-bold text-accent-secondary">
                <span className="sr-only">Current price </span>
                ${product.price.toFixed(2)}
              </span>
              <s className="text-xs text-subtext">
                <span className="sr-only">Former price </span>
                ${(product.price * 2).toFixed(2)}
              </s>
            </div>
          </div>

          <p className="mb-3 flex-1 text-sm sm:mb-4 leading-relaxed text-subtext">{product.description}</p>

          <span className="mb-3 self-start rounded-md sm:mb-4 bg-accent-secondary/10 px-2.5 py-1 text-xs font-bold tracking-wide text-accent-secondary">
            50% OFF
          </span>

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
