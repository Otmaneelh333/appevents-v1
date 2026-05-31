"use client";

import { useMemo, useState } from "react";
import type * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";

import {
  Container,
  SectionHeader,
  SelectField,
  TextareaField,
  TextField
} from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { weddingSizes } from "@/lib/domain/budget-options";
import { providerCategories, providerCities } from "@/lib/domain/provider-options";
import {
  createQuoteSchema,
  type QuoteFormValues,
  type QuoteValidationMessages
} from "@/lib/validations/quote-schema";
import { quoteService } from "@/lib/services/quote-service";
import type { ProviderCategory, ProviderCity } from "@/types/provider";
import type { WeddingSize } from "@/types/quote";

export type QuotePageContent = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  form: {
    sections: {
      contact: string;
      wedding: string;
      details: string;
    };
    fields: {
      fullName: string;
      email: string;
      phone: string;
      city: string;
      category: string;
      weddingDate: string;
      guestCount: string;
      budget: string;
      weddingSize: string;
      message: string;
    };
    placeholders: {
      fullName: string;
      email: string;
      phone: string;
      guestCount: string;
      budget: string;
      message: string;
    };
    submit: string;
    submitting: string;
    successTitle: string;
    successDescription: string;
    errorTitle: string;
  };
  validation: QuoteValidationMessages;
  categories: Record<ProviderCategory, string>;
  cities: Record<ProviderCity, string>;
  weddingSizes: Record<WeddingSize, string>;
};

type QuoteFormProps = {
  content: QuotePageContent;
};

export function QuoteForm({ content }: QuoteFormProps) {
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const schema = useMemo(
    () => createQuoteSchema(content.validation),
    [content.validation]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      city: "casablanca",
      category: "venue",
      weddingDate: "",
      guestCount: 120,
      budget: 50000,
      weddingSize: "medium",
      message: ""
    }
  });

  const cityOptions = providerCities.map((value) => ({
    value,
    label: content.cities[value]
  }));
  const categoryOptions = providerCategories.map((value) => ({
    value,
    label: content.categories[value]
  }));
  const weddingSizeOptions = weddingSizes.map((value) => ({
    value,
    label: content.weddingSizes[value]
  }));

  async function onSubmit(values: QuoteFormValues) {
    setSubmitStatus("idle");

    try {
      await quoteService.createQuote(values);
      setSubmitStatus("success");
      reset();
    } catch {
      setSubmitStatus("error");
    }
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
        <Container>
          <Card className="mx-auto max-w-4xl">
            <CardContent className="p-4 sm:p-6 lg:p-8">
              <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
                <Fieldset title={content.form.sections.contact}>
                  <TextField
                    label={content.form.fields.fullName}
                    placeholder={content.form.placeholders.fullName}
                    error={errors.fullName?.message}
                    {...register("fullName")}
                  />
                  <TextField
                    label={content.form.fields.email}
                    placeholder={content.form.placeholders.email}
                    error={errors.email?.message}
                    type="email"
                    {...register("email")}
                  />
                  <TextField
                    label={content.form.fields.phone}
                    placeholder={content.form.placeholders.phone}
                    error={errors.phone?.message}
                    type="tel"
                    {...register("phone")}
                  />
                </Fieldset>

                <Fieldset title={content.form.sections.wedding}>
                  <SelectField
                    label={content.form.fields.city}
                    error={errors.city?.message}
                    options={cityOptions}
                    {...register("city")}
                  />
                  <SelectField
                    label={content.form.fields.category}
                    error={errors.category?.message}
                    options={categoryOptions}
                    {...register("category")}
                  />
                  <TextField
                    label={content.form.fields.weddingDate}
                    error={errors.weddingDate?.message}
                    type="date"
                    {...register("weddingDate")}
                  />
                  <SelectField
                    label={content.form.fields.weddingSize}
                    error={errors.weddingSize?.message}
                    options={weddingSizeOptions}
                    {...register("weddingSize")}
                  />
                </Fieldset>

                <Fieldset title={content.form.sections.details}>
                  <TextField
                    label={content.form.fields.guestCount}
                    placeholder={content.form.placeholders.guestCount}
                    error={errors.guestCount?.message}
                    type="number"
                    min={20}
                    {...register("guestCount", { valueAsNumber: true })}
                  />
                  <TextField
                    label={content.form.fields.budget}
                    placeholder={content.form.placeholders.budget}
                    error={errors.budget?.message}
                    type="number"
                    min={1000}
                    {...register("budget", { valueAsNumber: true })}
                  />
                  <TextareaField
                    label={content.form.fields.message}
                    placeholder={content.form.placeholders.message}
                    error={errors.message?.message}
                    {...register("message")}
                  />
                </Fieldset>

                {submitStatus === "success" ? (
                  <Alert
                    title={content.form.successTitle}
                    description={content.form.successDescription}
                    tone="success"
                  />
                ) : null}
                {submitStatus === "error" ? (
                  <Alert title={content.form.errorTitle} tone="error" />
                ) : null}

                <div className="flex justify-end">
                  <Button type="submit" size="lg" disabled={isSubmitting}>
                    <Send className="rtl:rotate-180" aria-hidden />
                    {isSubmitting ? content.form.submitting : content.form.submit}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </Container>
      </section>
    </div>
  );
}

function Fieldset({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="space-y-4">
      <legend className="mb-4 text-lg font-semibold text-foreground">
        {title}
      </legend>
      <div className="grid gap-4 md:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function Alert({
  title,
  description,
  tone
}: {
  title: string;
  description?: string;
  tone: "success" | "error";
}) {
  return (
    <div
      className={
        tone === "success"
          ? "rounded-md border border-primary/25 bg-primary/10 p-4 text-primary"
          : "rounded-md border border-destructive/25 bg-destructive/10 p-4 text-destructive"
      }
      role="status"
    >
      <p className="font-medium">{title}</p>
      {description ? <p className="mt-1 text-sm">{description}</p> : null}
    </div>
  );
}
