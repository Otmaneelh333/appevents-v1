import { MapPin, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

import { RatingStars } from "./rating-stars";

export type ProviderCardProps = {
  name: string;
  category: string;
  city: string;
  description: string;
  rating: number;
  ratingLabel: string;
  priceLabel?: string;
  ctaLabel: string;
  featuredLabel?: string;
  verifiedLabel?: string;
  className?: string;
};

export function ProviderCard({
  name,
  category,
  city,
  description,
  rating,
  ratingLabel,
  priceLabel,
  ctaLabel,
  featuredLabel,
  verifiedLabel,
  className
}: ProviderCardProps) {
  return (
    <Card
      className={cn(
        "group overflow-hidden transition hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md",
        className
      )}
    >
      <div className="h-2 bg-gradient-to-r from-primary via-accent to-primary/70" />
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-2 text-start">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{category}</Badge>
              {featuredLabel ? <Badge variant="accent">{featuredLabel}</Badge> : null}
            </div>
            <CardTitle className="line-clamp-2">{name}</CardTitle>
          </div>
          {verifiedLabel ? (
            <span
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"
              title={verifiedLabel}
              aria-label={verifiedLabel}
            >
              <ShieldCheck className="size-4" aria-hidden />
            </span>
          ) : null}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
          {description}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-4" aria-hidden />
            {city}
          </span>
          <RatingStars value={rating} label={ratingLabel} />
        </div>
      </CardContent>
      <CardFooter className="justify-between border-t pt-5">
        {priceLabel ? (
          <p className="text-sm font-semibold text-foreground">{priceLabel}</p>
        ) : (
          <span aria-hidden />
        )}
        <Button size="sm">{ctaLabel}</Button>
      </CardFooter>
    </Card>
  );
}
