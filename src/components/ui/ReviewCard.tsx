import { Star } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import type { Review } from "@/types";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <GlassCard className="w-[340px] shrink-0 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-secondary/40 hover:shadow-[0_20px_60px_rgba(0,168,255,0.15)] sm:w-[380px]">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-secondary font-display text-sm font-bold text-[#03040a]">
          {review.initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{review.name}</p>
          <p className="text-xs text-subtext">
            {review.handle} · {review.platform}
          </p>
        </div>
      </div>

      <div className="mb-3 flex gap-1">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} className="size-4 fill-accent-secondary text-accent-secondary" />
        ))}
      </div>

      <p className="text-sm leading-relaxed text-subtext">&ldquo;{review.text}&rdquo;</p>
    </GlassCard>
  );
}
