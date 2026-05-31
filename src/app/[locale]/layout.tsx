import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";

import "../globals.css";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { routing, type Locale } from "@/lib/i18n/routing";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans"
});

export const metadata: Metadata = {
  title: "Mariage Marocain 360",
  description: "Marketplace premium de prestataires de mariage au Maroc."
};

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export default async function LocaleLayout({
  children,
  params
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  setRequestLocale(currentLocale);

  const messages = await getMessages({ locale: currentLocale });
  const direction = currentLocale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={currentLocale} dir={direction} suppressHydrationWarning>
      <body className={geistSans.variable}>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className="min-h-screen bg-background">
              <SiteHeader locale={currentLocale} />
              <main className="min-h-[calc(100vh-9rem)]">{children}</main>
              <SiteFooter locale={currentLocale} />
            </div>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
