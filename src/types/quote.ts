import type { ProviderCategory, ProviderCity } from "@/types/provider";

export type WeddingSize = "intimate" | "medium" | "large" | "grand";

export type QuoteRequest = {
  fullName: string;
  email: string;
  phone: string;
  city: ProviderCity;
  category: ProviderCategory;
  weddingDate: string;
  guestCount: number;
  budget: number;
  weddingSize: WeddingSize;
  message: string;
};

export type QuoteResponse = {
  id: string;
  status: "created";
};

export type CreateQuoteRequestDto = QuoteRequest;

export type CreateQuoteResponseDto = QuoteResponse;
