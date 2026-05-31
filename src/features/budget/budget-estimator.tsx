"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calculator } from "lucide-react";
import { useForm } from "react-hook-form";

import {
  Container,
  SectionHeader,
  SelectField,
  TextField
} from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { budgetTiers } from "@/lib/domain/budget-options";
import { providerCities } from "@/lib/domain/provider-options";
import { budgetService } from "@/lib/services/budget-service";
import {
  createBudgetEstimateSchema,
  type BudgetEstimateFormValues,
  type BudgetValidationMessages
} from "@/lib/validations/budget-schema";
import type {
  BudgetEstimateResponseDto,
  BudgetItemKey,
  BudgetTier
} from "@/types/budget";
import type { ProviderCity } from "@/types/provider";

export type BudgetPageContent = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  form: {
    city: string;
    guestCount: string;
    tier: string;
    guestPlaceholder: string;
    submit: string;
    submitting: string;
  };
  result: {
    title: string;
    total: string;
    currency: string;
  };
  validation: BudgetValidationMessages;
  cities: Record<ProviderCity, string>;
  tiers: Record<BudgetTier, string>;
  items: Record<BudgetItemKey, string>;
};

type BudgetEstimatorProps = {
  content: BudgetPageContent;
};

export function BudgetEstimator({ content }: BudgetEstimatorProps) {
  const [estimate, setEstimate] = useState<BudgetEstimateResponseDto | null>(
    null
  );

  const schema = useMemo(
    () => createBudgetEstimateSchema(content.validation),
    [content.validation]
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<BudgetEstimateFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      city: "casablanca",
      guestCount: 120,
      tier: "balanced"
    }
  });

  const cityOptions = providerCities.map((value) => ({
    value,
    label: content.cities[value]
  }));
  const tierOptions = budgetTiers.map((value) => ({
    value,
    label: content.tiers[value]
  }));

  async function onSubmit(values: BudgetEstimateFormValues) {
    setEstimate(await budgetService.estimateBudget(values));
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

      <section className="py-10">
        <Container className="grid gap-6 lg:grid-cols-[0.85fr_1fr]">
          <Card>
            <CardContent className="p-4 sm:p-6">
              <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
                <SelectField
                  label={content.form.city}
                  error={errors.city?.message}
                  options={cityOptions}
                  {...register("city")}
                />
                <TextField
                  label={content.form.guestCount}
                  placeholder={content.form.guestPlaceholder}
                  error={errors.guestCount?.message}
                  type="number"
                  min={20}
                  {...register("guestCount", { valueAsNumber: true })}
                />
                <SelectField
                  label={content.form.tier}
                  error={errors.tier?.message}
                  options={tierOptions}
                  {...register("tier")}
                />
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  <Calculator aria-hidden />
                  {isSubmitting ? content.form.submitting : content.form.submit}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="space-y-5">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
                    {content.result.title}
                  </p>
                  <p className="mt-2 text-4xl font-semibold text-foreground">
                    {estimate
                      ? `${estimate.total.toLocaleString("fr-MA")} ${content.result.currency}`
                      : content.result.total}
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(estimate?.items ?? []).map((item) => (
                    <div
                      key={item.key}
                      className="rounded-md border bg-background p-4"
                    >
                      <p className="text-sm font-medium text-foreground">
                        {content.items[item.key]}
                      </p>
                      <p className="mt-1 text-lg font-semibold text-primary">
                        {item.amount.toLocaleString("fr-MA")}{" "}
                        {content.result.currency}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {Math.round(item.percentage * 100)}%
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </Container>
      </section>
    </div>
  );
}
