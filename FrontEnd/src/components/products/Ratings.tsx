import { Star } from "lucide-react";

interface RatingsProps {
  rating?: number;
}

export function Ratings({ rating = 0 }: RatingsProps) {
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`Rated ${rating.toFixed(1)} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = rating >= star;
        const half = !filled && rating >= star - 0.5;
        return (
          <Star
            key={star}
            className={
              filled || half
                ? "h-4 w-4 fill-amber-400 text-amber-400"
                : "h-4 w-4 text-muted-foreground/40"
            }
          />
        );
      })}
    </div>
  );
}
