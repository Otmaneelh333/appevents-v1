import {
  budgetDistribution,
  cityBudgetMultipliers,
  tierGuestPrices
} from "@/data/budget.mock";
import type {
  BudgetEstimateRequestDto,
  BudgetEstimateResponseDto
} from "@/types/budget";
import type { CreateQuoteResponseDto } from "@/types/quote";

export function createMockQuoteResponse(): CreateQuoteResponseDto {
  return {
    id: `quote-${Date.now()}`,
    status: "created"
  };
}

export function createMockBudgetEstimate(
  payload: BudgetEstimateRequestDto
): BudgetEstimateResponseDto {
  const baseTotal =
    payload.guestCount *
    tierGuestPrices[payload.tier] *
    cityBudgetMultipliers[payload.city];
  const total = Math.round(baseTotal / 100) * 100;

  return {
    currency: "MAD",
    total,
    items: Object.entries(budgetDistribution).map(([key, percentage]) => ({
      key: key as keyof typeof budgetDistribution,
      percentage,
      amount: Math.round((total * percentage) / 100) * 100
    }))
  };
}
