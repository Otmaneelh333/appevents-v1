import { getTranslations } from "next-intl/server";

import type { Locale } from "@/lib/i18n/routing";

type SiteFooterProps = {
  locale: Locale;
};

export async function SiteFooter({ locale }: SiteFooterProps) {
  const t = await getTranslations({ locale, namespace: "footer" });

  return (
    <footer className="border-t bg-card">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>{t("copyright")}</p>
        <p>{t("tagline")}</p>
      </div>
    </footer>
  );
}
