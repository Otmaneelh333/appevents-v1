import { getMessages } from "next-intl/server";

import { HomePage, type HomeContent } from "@/features/home/home-page";
import type { Locale } from "@/lib/i18n/routing";

type HomePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function Page({ params }: HomePageProps) {
  const { locale } = await params;
  const messages = await getMessages({ locale: locale as Locale });
  const home = messages.home as unknown as HomeContent;

  return <HomePage content={home} />;
}
