import { NextResponse } from "next/server";

import { createMockBudgetEstimate } from "@/lib/api/mock-responses";
import { budgetEstimateApiSchema } from "@/lib/validations/budget-schema";

export async function POST(request: Request) {
  const payload = await request.json();
  const result = budgetEstimateApiSchema.safeParse(payload);

  if (!result.success) {
    return NextResponse.json(
      {
        message: "Invalid budget estimate payload",
        errors: result.error.flatten().fieldErrors
      },
      { status: 400 }
    );
  }

  return NextResponse.json(createMockBudgetEstimate(result.data));
}
