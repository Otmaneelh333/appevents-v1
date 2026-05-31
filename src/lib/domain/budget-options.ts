import type { BudgetTier } from "@/types/budget";
import type { WeddingSize } from "@/types/quote";

export const budgetTiers = [
  "essential",
  "balanced",
  "premium"
] as const satisfies readonly BudgetTier[];

export const weddingSizes = [
  "intimate",
  "medium",
  "large",
  "grand"
] as const satisfies readonly WeddingSize[];

export function isBudgetTier(value: string): value is BudgetTier {
  return budgetTiers.includes(value as BudgetTier);
}
