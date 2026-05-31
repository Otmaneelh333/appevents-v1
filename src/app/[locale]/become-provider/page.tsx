import { getMessages } from "next-intl/server";

import { Container, SectionHeader } from "@/components/common";
import { Card, CardContent } from "@/components/ui/card";
import type { Locale } from "@/lib/i18n/routing";

type BecomeProviderContent = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  items: Array<{
    title: string;
    description: string;
  }>;
};

type BecomeProviderPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function BecomeProviderPage({
  params
}: BecomeProviderPageProps) {
  const { locale } = await params;
  const messages = await getMessages({ locale: locale as Locale });
  const content =
    messages.becomeProviderPage as unknown as BecomeProviderContent;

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
        <Container className="grid gap-4 md:grid-cols-3">
          {content.items.map((item) => (
            <Card key={item.title}>
              <CardContent className="space-y-2 p-5">
                <h2 className="text-lg font-semibold text-foreground">
                  {item.title}
                </h2>
                <p className="text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </Container>
      </section>
    </div>
  );
}
