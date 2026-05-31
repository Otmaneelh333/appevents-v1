import { getMessages } from "next-intl/server";

import {
  ProviderMarketplace,
  type ProvidersPageContent
} from "@/features/providers/provider-marketplace";
import type { Locale } from "@/lib/i18n/routing";
import { providerService } from "@/lib/services/provider-service";

type ProvidersPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function ProvidersPage({ params }: ProvidersPageProps) {
  const { locale } = await params;
  const messages = await getMessages({ locale: locale as Locale });
  const providers = await providerService.listProviders();
  const content = messages.providersPage as unknown as ProvidersPageContent;

  return <ProviderMarketplace providers={providers.items} content={content} />;
}
