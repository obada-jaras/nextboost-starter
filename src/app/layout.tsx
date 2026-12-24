import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { ClerkProvider } from "@clerk/nextjs";
import { locales, parseLocale } from "@/i18n/config";
import { ConvexClientProvider } from "@/components/site/convex-client-provider";
import { ThemeProvider } from "@/components/site/theme-provider";
import "./globals.css";

export const metadata = { title: "NextBoost Starter", description: "An Arabic and English Next.js starter" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = parseLocale(await getLocale());
  const clerk = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const url = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (Boolean(clerk) !== Boolean(process.env.CLERK_SECRET_KEY)) throw new Error("Configure both Clerk keys");
  if (url && !clerk) throw new Error("Configure Clerk before enabling Convex");
  const content = (
    <NextIntlClientProvider>
      {url ? <ConvexClientProvider url={url}>{children}</ConvexClientProvider> : children}
    </NextIntlClientProvider>
  );
  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
        >
          {clerk ? <ClerkProvider localization={locales[locale]}>{content}</ClerkProvider> : content}
        </ThemeProvider>
      </body>
    </html>
  );
}
