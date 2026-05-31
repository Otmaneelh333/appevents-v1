import { NextResponse } from "next/server";

import { createMockQuoteResponse } from "@/lib/api/mock-responses";
import { createQuoteSchema } from "@/lib/validations/quote-schema";

const quoteApiSchema = createQuoteSchema({
  fullNameRequired: "fullName is required",
  emailInvalid: "email must be valid",
  phoneRequired: "phone is required",
  cityRequired: "city is required",
  categoryRequired: "category is required",
  weddingDateRequired: "weddingDate is required",
  guestCountMin: "guestCount must be at least 20",
  budgetMin: "budget must be at least 1000",
  weddingSizeRequired: "weddingSize is required",
  messageRequired: "message must contain at least 10 characters"
});

export async function POST(request: Request) {
  const payload = await request.json();
  const result = quoteApiSchema.safeParse(payload);

  if (!result.success) {
    return NextResponse.json(
      {
        message: "Invalid quote payload",
        errors: result.error.flatten().fieldErrors
      },
      { status: 400 }
    );
  }

  return NextResponse.json(createMockQuoteResponse(), { status: 201 });
}
