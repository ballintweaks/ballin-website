"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionTag } from "@/components/ui/SectionTag";
import { RevealText } from "@/components/ui/RevealText";
import { ProductCard } from "@/components/ui/ProductCard";
import { PRODUCTS } from "@/lib/data";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Console", "Bundle", "Specialty", "Settings"] as const;

const FEATURED_PRODUCTS = ["premium-tweaker", "pro-tweaker"].flatMap((id) =>
  PRODUCTS.filter((product) => product.id === id),
);

export function Products() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(
    () => (active === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)),
    [active],
  );

  return (
    <section id="products" className="relative py-14 sm:py-32">
      <section aria-labelledby="featured-products-heading" className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 id="featured-products-heading" className="text-center font-display text-3xl font-bold text-white sm:text-5xl">
          Featured Products
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6">
          {FEATURED_PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <a
            href="#all-products"
            className="rounded-full border border-accent-secondary/40 px-6 py-3 text-sm font-semibold text-accent-secondary transition-colors hover:bg-accent-secondary/10"
          >
            View all products
          </a>
        </div>
      </section>

      <div id="all-products" className="mx-auto mt-14 max-w-7xl scroll-mt-24 px-4 sm:mt-24 sm:scroll-mt-28 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTag>Products</SectionTag>
          <RevealText
            as="h2"
            text="Tweak Packs Built To Win"
            className="mx-auto mt-6 justify-center font-display text-4xl font-bold text-white sm:text-5xl"
          />
          <p className="mt-3 text-base text-subtext sm:mt-5 sm:text-lg">
            Every pack is engineered, tested, and delivered instantly — pick your platform and
            start playing at your true potential.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap sm:mt-12 items-center justify-center gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              data-cursor-pointer
              className={cn(
                "relative min-h-11 rounded-full px-4 py-2 text-sm sm:min-h-0 sm:px-5 font-medium transition-colors duration-300",
                active === category ? "text-[#03040a]" : "glass text-subtext hover:text-white",
              )}
            >
              {active === category && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-accent to-accent-secondary"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
