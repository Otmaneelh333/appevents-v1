import { z } from "zod";

import { weddingSizes } from "@/lib/domain/budget-options";
import { providerCategories, providerCities } from "@/lib/domain/provider-options";

export type QuoteValidationMessages = {
  fullNameRequired: string;
  emailInvalid: string;
  phoneRequired: string;
  cityRequired: string;
  categoryRequired: string;
  weddingDateRequired: string;
  guestCountMin: string;
  budgetMin: string;
  weddingSizeRequired: string;
  messageRequired: string;
};

export function createQuoteSchema(messages: QuoteValidationMessages) {
  return z.object({
    fullName: z.string().trim().min(2, messages.fullNameRequired),
    email: z.string().trim().email(messages.emailInvalid),
    phone: z.string().trim().min(8, messages.phoneRequired),
    city: z.enum(providerCities, { message: messages.cityRequired }),
    category: z.enum(providerCategories, { message: messages.categoryRequired }),
    weddingDate: z.string().min(1, messages.weddingDateRequired),
    guestCount: z.number().int().min(20, messages.guestCountMin),
    budget: z.number().int().min(1000, messages.budgetMin),
    weddingSize: z.enum(weddingSizes, { message: messages.weddingSizeRequired }),
    message: z.string().trim().min(10, messages.messageRequired)
  });
}

export type QuoteFormValues = z.infer<ReturnType<typeof createQuoteSchema>>;
