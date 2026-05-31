import { postJson } from "@/lib/services/http-client";
import type {
  CreateQuoteRequestDto,
  CreateQuoteResponseDto
} from "@/types/quote";

export const quoteService = {
  async createQuote(
    payload: CreateQuoteRequestDto
  ): Promise<CreateQuoteResponseDto> {
    return postJson<CreateQuoteResponseDto, CreateQuoteRequestDto>(
      "/api/quotes",
      payload
    );
  }
};
