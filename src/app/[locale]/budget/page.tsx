import { getMessages } from "next-intl/server";

import {
  BudgetEstimator,
  type BudgetPageContent
} from "@/features/budget/budget-estimator";
import type { Locale } from "@/lib/i18n/routing";

type BudgetPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function BudgetPage({ params }: BudgetPageProps) {
  const { locale } = await params;
  const messages = await getMessages({ locale: locale as Locale });
  const content = messages.budgetPage as unknown as BudgetPageContent;

  return <BudgetEstimator content={content} />;
}
