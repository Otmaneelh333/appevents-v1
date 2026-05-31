export type ProviderCategory =
  | "venue"
  | "photography"
  | "catering"
  | "music"
  | "decor"
  | "neggafa";

export type ProviderCity =
  | "casablanca"
  | "rabat"
  | "marrakech"
  | "fes"
  | "tangier"
  | "agadir";

export type Provider = {
  id: string;
  slug: string;
  category: ProviderCategory;
  city: ProviderCity;
  rating: number;
  reviewCount: number;
  minPrice: number | null;
  featured: boolean;
  verified: boolean;
};

export type ProviderSort = "recommended" | "rating" | "priceAsc";

export type ProviderDto = Provider;

export type ListProvidersRequestDto = {
  category?: ProviderCategory;
  city?: ProviderCity;
  featured?: boolean;
};

export type ListProvidersResponseDto = {
  items: ProviderDto[];
  total: number;
};

export type ProviderDetailResponseDto = {
  item: ProviderDto | null;
};
