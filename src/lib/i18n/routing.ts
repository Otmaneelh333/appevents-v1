import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "ar"],
  defaultLocale: "fr",
  localePrefix: "always"
});

export type Locale = (typeof routing.locales)[number];

export const localeLabels: Record<Locale, string> = {
  fr: "FR",
  ar: "AR"
};

export const localeDirections: Record<Locale, "ltr" | "rtl"> = {
  fr: "ltr",
  ar: "rtl"
};

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  ar: "العربية"
};

export const i18n = {
  ...routing,
  localeLabels,
  localeDirections,
  localeNames
};
