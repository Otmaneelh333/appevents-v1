import Image from "next/image";
import {
  ArrowRight,
  CalendarCheck,
  Camera,
  CheckCircle2,
  ChefHat,
  Flower2,
  Gem,
  Landmark,
  Music,
  Search,
  Sparkles,
  WalletCards
} from "lucide-react";

import {
  CategoryPill,
  Container,
  ProviderCard,
  SearchInput,
  SectionHeader
} from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/lib/i18n/navigation";

type Category = {
  label: string;
};

type Step = {
  title: string;
  description: string;
};

type Benefit = {
  title: string;
  description: string;
};

type Provider = {
  name: string;
  category: string;
  city: string;
  description: string;
  rating: number;
  priceLabel: string;
  featuredLabel?: string;
};

type Faq = {
  question: string;
  answer: string;
};

export type HomeContent = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    searchLabel: string;
    searchPlaceholder: string;
    stats: Array<{
      value: string;
      label: string;
    }>;
  };
  categories: {
    eyebrow: string;
    title: string;
    description: string;
    items: Category[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    description: string;
    steps: Step[];
  };
  budget: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    highlights: string[];
  };
  featured: {
    eyebrow: string;
    title: string;
    description: string;
    ratingLabel: string;
    ctaLabel: string;
    verifiedLabel: string;
    providers: Provider[];
  };
  providers: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    items: Benefit[];
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    items: Faq[];
  };
};

const categoryIcons = [Landmark, Camera, ChefHat, Music, Flower2, Gem];
const stepIcons = [Search, CalendarCheck, CheckCircle2];

type HomePageProps = {
  content: HomeContent;
};

export function HomePage({ content }: HomePageProps) {
  return (
    <div className="overflow-hidden">
      <HeroSection content={content.hero} />
      <CategoriesSection content={content.categories} />
      <HowItWorksSection content={content.howItWorks} />
      <BudgetSection content={content.budget} />
      <FeaturedProvidersSection content={content.featured} />
      <ProvidersSection content={content.providers} />
      <FaqSection content={content.faq} />
    </div>
  );
}

function HeroSection({ content }: { content: HomeContent["hero"] }) {
  return (
    <section className="relative border-b bg-background">
      <Container className="grid min-h-[calc(100vh-4rem)] items-center gap-10 py-10 lg:grid-cols-[1fr_0.95fr] lg:py-14">
        <div className="max-w-3xl space-y-8">
          <Badge variant="accent">{content.eyebrow}</Badge>
          <div className="space-y-5">
            <h1 className="text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              {content.title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
              {content.description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/providers">
                {content.primaryCta}
                <ArrowRight className="rtl:rotate-180" aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/budget">{content.secondaryCta}</Link>
            </Button>
          </div>
          <div className="max-w-xl rounded-lg border bg-card/90 p-3 shadow-sm">
            <SearchInput
              label={content.searchLabel}
              placeholder={content.searchPlaceholder}
            />
          </div>
          <div className="grid max-w-2xl grid-cols-3 gap-3">
            {content.stats.map((stat) => (
              <div key={stat.label} className="rounded-lg border bg-card p-4">
                <p className="text-2xl font-semibold text-foreground">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm leading-5 text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-h-[360px] overflow-hidden rounded-lg border bg-card shadow-sm lg:min-h-[560px]">
          <Image
            src="/images/moroccan-wedding-hero.png"
            alt={content.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 44vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-5">
            <div className="inline-flex items-center gap-2 rounded-md bg-background/90 px-3 py-2 text-sm font-medium text-foreground backdrop-blur">
              <Sparkles className="size-4 text-accent" aria-hidden />
              <span>{content.eyebrow}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function CategoriesSection({ content }: { content: HomeContent["categories"] }) {
  return (
    <section className="bg-card py-16">
      <Container className="space-y-8">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />
        <div className="flex flex-wrap gap-3">
          {content.items.map((category, index) => {
            const Icon = categoryIcons[index % categoryIcons.length];

            return (
              <CategoryPill
                key={category.label}
                icon={<Icon className="size-4" aria-hidden />}
              >
                {category.label}
              </CategoryPill>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function HowItWorksSection({
  content
}: {
  content: HomeContent["howItWorks"];
}) {
  return (
    <section className="py-16">
      <Container className="space-y-8">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          align="center"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {content.steps.map((step, index) => {
            const Icon = stepIcons[index % stepIcons.length];

            return (
              <Card key={step.title}>
                <CardContent className="space-y-4 p-5">
                  <span className="inline-flex size-11 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-6 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function BudgetSection({ content }: { content: HomeContent["budget"] }) {
  return (
    <section className="bg-primary py-16 text-primary-foreground">
      <Container className="grid gap-8 lg:grid-cols-[0.9fr_1fr] lg:items-center">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            {content.eyebrow}
          </p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            {content.title}
          </h2>
          <p className="text-base leading-7 text-primary-foreground/78">
            {content.description}
          </p>
          <Button asChild variant="accent" size="lg">
            <Link href="/budget">{content.cta}</Link>
          </Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {content.highlights.map((highlight) => (
            <div
              key={highlight}
              className="rounded-lg border border-primary-foreground/15 bg-primary-foreground/8 p-4"
            >
              <div className="mb-3 inline-flex size-9 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <WalletCards className="size-4" aria-hidden />
              </div>
              <p className="text-sm leading-6 text-primary-foreground">
                {highlight}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FeaturedProvidersSection({
  content
}: {
  content: HomeContent["featured"];
}) {
  return (
    <section className="py-16">
      <Container className="space-y-8">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          action={
            <Button asChild variant="outline">
              <Link href="/providers">{content.ctaLabel}</Link>
            </Button>
          }
        />
        <div className="grid gap-5 md:grid-cols-3">
          {content.providers.map((provider) => (
            <ProviderCard
              key={provider.name}
              {...provider}
              ratingLabel={content.ratingLabel}
              ctaLabel={content.ctaLabel}
              verifiedLabel={content.verifiedLabel}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProvidersSection({ content }: { content: HomeContent["providers"] }) {
  return (
    <section className="bg-card py-16">
      <Container className="grid gap-8 lg:grid-cols-[0.85fr_1fr] lg:items-start">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          action={
            <Button asChild>
              <Link href="/become-provider">{content.cta}</Link>
            </Button>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {content.items.map((item) => (
            <Card key={item.title}>
              <CardContent className="space-y-2 p-5">
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FaqSection({ content }: { content: HomeContent["faq"] }) {
  return (
    <section className="py-16">
      <Container className="space-y-8">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          align="center"
        />
        <div className="mx-auto grid max-w-4xl gap-3">
          {content.items.map((item) => (
            <details
              key={item.question}
              className="group rounded-lg border bg-card p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-start font-semibold text-foreground">
                {item.question}
                <span className="text-accent transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
