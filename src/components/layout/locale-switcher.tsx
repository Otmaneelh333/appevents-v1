"use client";

import { useTranslations } from "next-intl";

import { usePathname, useRouter } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/routing";

type LocaleSwitcherProps = {
  locale: Locale;
};

export function LocaleSwitcher({ locale }: LocaleSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("localeSwitcher");
  const nextLocale = locale === "fr" ? "ar" : "fr";
  const nextLocaleLabel = t(nextLocale);

  return (
    <button
      type="button"
      onClick={() => router.replace(pathname, { locale: nextLocale })}
      className="inline-flex h-9 min-w-12 items-center justify-center rounded-md border bg-background px-3 text-sm font-medium transition hover:bg-secondary"
      aria-label={nextLocaleLabel}
    >
      {nextLocaleLabel}
    </button>
  );
}
