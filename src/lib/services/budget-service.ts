import { postJson } from "@/lib/services/http-client";
import type {
  BudgetEstimateRequestDto,
  BudgetEstimateResponseDto
} from "@/types/budget";

export const budgetService = {
  async estimateBudget(
    payload: BudgetEstimateRequestDto
  ): Promise<BudgetEstimateResponseDto> {
    return postJson<BudgetEstimateResponseDto, BudgetEstimateRequestDto>(
      "/api/budget/estimate",
      payload
    );
  }
};
