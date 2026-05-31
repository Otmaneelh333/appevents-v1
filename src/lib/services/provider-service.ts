import { providersMock } from "@/data/providers.mock";
import type {
  ListProvidersRequestDto,
  ListProvidersResponseDto,
  ProviderDetailResponseDto
} from "@/types/provider";

export const providerService = {
  async listProviders(
    params: ListProvidersRequestDto = {}
  ): Promise<ListProvidersResponseDto> {
    const items = providersMock.filter((provider) => {
      return (
        (!params.category || provider.category === params.category) &&
        (!params.city || provider.city === params.city) &&
        (params.featured === undefined || provider.featured === params.featured)
      );
    });

    return {
      items,
      total: items.length
    };
  },

  async getProviderBySlug(slug: string): Promise<ProviderDetailResponseDto> {
    return {
      item: providersMock.find((provider) => provider.slug === slug) ?? null
    };
  }
};
