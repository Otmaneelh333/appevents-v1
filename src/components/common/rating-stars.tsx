import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

type RatingStarsProps = {
  value: number;
  max?: number;
  label: string;
  className?: string;
  showValue?: boolean;
};

export function RatingStars({
  value,
  max = 5,
  label,
  className,
  showValue = true
}: RatingStarsProps) {
  const roundedValue = Math.max(0, Math.min(max, value));

  return (
    <div
      className={cn("inline-flex items-center gap-2", className)}
      aria-label={label}
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden>
        {Array.from({ length: max }).map((_, index) => {
          const filled = index + 1 <= Math.round(roundedValue);

          return (
            <Star
              key={index}
              className={cn(
                "size-4",
                filled
                  ? "fill-accent text-accent"
                  : "fill-muted text-muted-foreground/35"
              )}
            />
          );
        })}
      </span>
      {showValue ? (
        <span className="text-sm font-medium text-foreground">
          {roundedValue.toFixed(1)}
        </span>
      ) : null}
    </div>
  );
}
