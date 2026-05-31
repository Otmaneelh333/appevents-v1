import { getMessages } from "next-intl/server";

import {
  QuoteForm,
  type QuotePageContent
} from "@/features/quotes/quote-form";
import type { Locale } from "@/lib/i18n/routing";

type QuotePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function QuotePage({ params }: QuotePageProps) {
  const { locale } = await params;
  const messages = await getMessages({ locale: locale as Locale });
  const content = messages.quotePage as unknown as QuotePageContent;

  return <QuoteForm content={content} />;
}
