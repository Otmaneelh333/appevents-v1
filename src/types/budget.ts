import type { ProviderCity } from "@/types/provider";

export type BudgetTier = "essential" | "balanced" | "premium";

export type BudgetItemKey =
  | "venue"
  | "catering"
  | "photography"
  | "music"
  | "decor"
  | "neggafa";

export type BudgetEstimateRequestDto = {
  city: ProviderCity;
  guestCount: number;
  tier: BudgetTier;
};

export type BudgetEstimateItemDto = {
  key: BudgetItemKey;
  amount: number;
  percentage: number;
};

export type BudgetEstimateResponseDto = {
  currency: "MAD";
  total: number;
  items: BudgetEstimateItemDto[];
};
