import type { BudgetItemKey, BudgetTier } from "@/types/budget";
import type { ProviderCity } from "@/types/provider";

export const cityBudgetMultipliers: Record<ProviderCity, number> = {
  casablanca: 1.12,
  rabat: 1.08,
  marrakech: 1.15,
  fes: 0.94,
  tangier: 1,
  agadir: 0.98
};

export const tierGuestPrices: Record<BudgetTier, number> = {
  essential: 520,
  balanced: 820,
  premium: 1250
};

export const budgetDistribution: Record<BudgetItemKey, number> = {
  venue: 0.28,
  catering: 0.34,
  photography: 0.1,
  music: 0.09,
  decor: 0.12,
  neggafa: 0.07
};
