import { z } from "zod";

import { budgetTiers } from "@/lib/domain/budget-options";
import { providerCities } from "@/lib/domain/provider-options";

export type BudgetValidationMessages = {
  cityRequired: string;
  guestCountMin: string;
  tierRequired: string;
};

export function createBudgetEstimateSchema(messages: BudgetValidationMessages) {
  return z.object({
    city: z.enum(providerCities, { message: messages.cityRequired }),
    guestCount: z.number().int().min(20, messages.guestCountMin),
    tier: z.enum(budgetTiers, { message: messages.tierRequired })
  });
}

export const budgetEstimateApiSchema = createBudgetEstimateSchema({
  cityRequired: "city is required",
  guestCountMin: "guestCount must be at least 20",
  tierRequired: "tier is required"
});

export type BudgetEstimateFormValues = z.infer<
  ReturnType<typeof createBudgetEstimateSchema>
>;
