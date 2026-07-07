import { SectionTag } from "@/components/ui/SectionTag";
import { RevealText } from "@/components/ui/RevealText";
import { Marquee } from "@/components/ui/Marquee";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { REVIEWS } from "@/lib/data";

const ROW_ONE = REVIEWS.slice(0, 4);
const ROW_TWO = REVIEWS.slice(4, 8);

export function Reviews() {
  return (
    <section id="reviews" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <SectionTag>Reviews</SectionTag>
        <RevealText
          as="h2"
          text="Trusted By Competitive Players"
          className="mx-auto mt-6 justify-center font-display text-4xl font-bold text-white sm:text-5xl"
        />
        <p className="mx-auto mt-5 max-w-2xl text-lg text-subtext">
          Real feedback from real players who made the switch to Ballin Tweaks.
        </p>
      </div>

      <div className="mt-16 flex flex-col gap-6">
        <Marquee>
          {ROW_ONE.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </Marquee>
        <Marquee reverse>
          {ROW_TWO.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
