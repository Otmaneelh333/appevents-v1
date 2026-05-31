import type { ProviderCategory, ProviderCity, ProviderSort } from "@/types/provider";

export const providerCategories = [
  "venue",
  "photography",
  "catering",
  "music",
  "decor",
  "neggafa"
] as const satisfies readonly ProviderCategory[];

export const providerCities = [
  "casablanca",
  "rabat",
  "marrakech",
  "fes",
  "tangier",
  "agadir"
] as const satisfies readonly ProviderCity[];

export const providerSorts = [
  "recommended",
  "rating",
  "priceAsc"
] as const satisfies readonly ProviderSort[];

export function isProviderCategory(value: string): value is ProviderCategory {
  return providerCategories.includes(value as ProviderCategory);
}

export function isProviderCity(value: string): value is ProviderCity {
  return providerCities.includes(value as ProviderCity);
}
