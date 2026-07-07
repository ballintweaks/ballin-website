import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

export function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-screen pt-40 pb-32">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
      <div className="relative mx-auto max-w-3xl px-6">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-subtext transition-colors hover:text-accent-secondary"
        >
          <ArrowLeft className="size-4" />
          Back to home
        </Link>

        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">{title}</h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-widest text-subtext">
          Last updated {updated}
        </p>

        <GlassCard className="prose-invert mt-10 space-y-6 p-8 text-sm leading-relaxed text-subtext sm:p-10">
          {children}
        </GlassCard>
      </div>
    </div>
  );
}
