"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";

import {
  CategoryPill,
  CitySelector,
  Container,
  ProviderCard,
  SearchInput,
  SectionHeader
} from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { providerCategories, providerCities } from "@/lib/domain/provider-options";
import type {
  Provider,
  ProviderCategory,
  ProviderCity,
  ProviderSort
} from "@/types/provider";

type FilterOption<TValue extends string> = {
  value: TValue;
  label: string;
};

type ProviderCopy = {
  name: string;
  description: string;
};

export type ProvidersPageContent = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  filters: {
    searchLabel: string;
    searchPlaceholder: string;
    categoryLabel: string;
    allCategories: string;
    cityLabel: string;
    allCities: string;
    sortLabel: string;
    reset: string;
    results: string;
    oneResult: string;
  };
  sort: Record<ProviderSort, string>;
  categories: Record<ProviderCategory, string>;
  cities: Record<ProviderCity, string>;
  cards: {
    ratingLabel: string;
    ctaLabel: string;
    verifiedLabel: string;
    featuredLabel: string;
    onRequest: string;
    fromPrice: string;
    reviewCount: string;
  };
  empty: {
    title: string;
    description: string;
    action: string;
  };
  providers: Record<string, ProviderCopy>;
};

type ProviderMarketplaceProps = {
  providers: Provider[];
  content: ProvidersPageContent;
};

export function ProviderMarketplace({
  providers,
  content
}: ProviderMarketplaceProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProviderCategory | "all">("all");
  const [city, setCity] = useState<ProviderCity | "all">("all");
  const [sort, setSort] = useState<ProviderSort>("recommended");

  const filteredProviders = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const result = providers.filter((provider) => {
      const copy = content.providers[provider.slug];
      const haystack = [
        copy?.name,
        copy?.description,
        content.categories[provider.category],
        content.cities[provider.city]
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return (
        (!normalizedQuery || haystack.includes(normalizedQuery)) &&
        (category === "all" || provider.category === category) &&
        (city === "all" || provider.city === city)
      );
    });

    return result.sort((a, b) => {
      if (sort === "rating") {
        return b.rating - a.rating;
      }

      if (sort === "priceAsc") {
        const aPrice = a.minPrice ?? Number.POSITIVE_INFINITY;
        const bPrice = b.minPrice ?? Number.POSITIVE_INFINITY;

        return aPrice - bPrice;
      }

      return Number(b.featured) - Number(a.featured) || b.rating - a.rating;
    });
  }, [
    category,
    city,
    content.categories,
    content.cities,
    content.providers,
    providers,
    query,
    sort
  ]);

  const categoryOptions: FilterOption<ProviderCategory>[] = providerCategories.map(
    (value) => ({
      value,
      label: content.categories[value]
    })
  );

  const cityOptions = [
    { value: "all", label: content.filters.allCities },
    ...providerCities.map((value) => ({
      value,
      label: content.cities[value]
    }))
  ];

  const resultLabel =
    filteredProviders.length === 1
      ? content.filters.oneResult
      : content.filters.results;

  function resetFilters() {
    setQuery("");
    setCategory("all");
    setCity("all");
    setSort("recommended");
  }

  return (
    <div className="bg-background">
      <section className="border-b bg-card py-12">
        <Container>
          <SectionHeader
            eyebrow={content.hero.eyebrow}
            title={content.hero.title}
            description={content.hero.description}
          />
        </Container>
      </section>

      <section className="py-8">
        <Container className="space-y-6">
          <Card>
            <CardContent className="space-y-5 p-4 sm:p-5">
              <div className="grid gap-3 lg:grid-cols-[1.2fr_0.8fr_0.7fr]">
                <SearchInput
                  label={content.filters.searchLabel}
                  placeholder={content.filters.searchPlaceholder}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                <CitySelector
                  label={content.filters.cityLabel}
                  options={cityOptions}
                  value={city}
                  onChange={(event) =>
                    setCity(event.target.value as ProviderCity | "all")
                  }
                />
                <div className="relative">
                  <label htmlFor="provider-sort" className="sr-only">
                    {content.filters.sortLabel}
                  </label>
                  <select
                    id="provider-sort"
                    value={sort}
                    onChange={(event) =>
                      setSort(event.target.value as ProviderSort)
                    }
                    className="h-11 w-full rounded-md border bg-background px-3 text-sm text-foreground shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/25"
                  >
                    <option value="recommended">
                      {content.sort.recommended}
                    </option>
                    <option value="rating">{content.sort.rating}</option>
                    <option value="priceAsc">{content.sort.priceAsc}</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <SlidersHorizontal className="size-4" aria-hidden />
                  {content.filters.categoryLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  <CategoryPill
                    active={category === "all"}
                    onClick={() => setCategory("all")}
                  >
                    {content.filters.allCategories}
                  </CategoryPill>
                  {categoryOptions.map((option) => (
                    <CategoryPill
                      key={option.value}
                      active={category === option.value}
                      onClick={() => setCategory(option.value)}
                    >
                      {option.label}
                    </CategoryPill>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Badge variant="muted">
              {filteredProviders.length} {resultLabel}
            </Badge>
            <Button variant="ghost" onClick={resetFilters}>
              {content.filters.reset}
            </Button>
          </div>

          {filteredProviders.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredProviders.map((provider) => {
                const copy = content.providers[provider.slug];

                return (
                  <ProviderCard
                    key={provider.id}
                    name={copy.name}
                    category={content.categories[provider.category]}
                    city={content.cities[provider.city]}
                    description={copy.description}
                    rating={provider.rating}
                    ratingLabel={content.cards.ratingLabel}
                    ctaLabel={content.cards.ctaLabel}
                    verifiedLabel={
                      provider.verified
                        ? `${content.cards.verifiedLabel} · ${provider.reviewCount} ${content.cards.reviewCount}`
                        : undefined
                    }
                    featuredLabel={
                      provider.featured ? content.cards.featuredLabel : undefined
                    }
                    priceLabel={formatPrice(provider.minPrice, content)}
                  />
                );
              })}
            </div>
          ) : (
            <Card>
              <CardContent className="flex min-h-72 flex-col items-center justify-center gap-4 p-8 text-center">
                <div className="inline-flex size-12 items-center justify-center rounded-md bg-secondary text-primary">
                  <SlidersHorizontal className="size-5" aria-hidden />
                </div>
                <div className="max-w-md space-y-2">
                  <h2 className="text-xl font-semibold text-foreground">
                    {content.empty.title}
                  </h2>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {content.empty.description}
                  </p>
                </div>
                <Button onClick={resetFilters}>{content.empty.action}</Button>
              </CardContent>
            </Card>
          )}
        </Container>
      </section>
    </div>
  );
}

function formatPrice(price: number | null, content: ProvidersPageContent) {
  if (!price) {
    return content.cards.onRequest;
  }

  return content.cards.fromPrice.replace(
    "{price}",
    price.toLocaleString("fr-MA")
  );
}
