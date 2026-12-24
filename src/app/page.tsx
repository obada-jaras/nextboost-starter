"use client";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { setUserLocale } from "@/services/locale";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { resolvedTheme, setTheme } = useTheme();
  const t = useTranslations("Sample");
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold">{t("greeting")}</h1>
      <Button onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}>{t("toggleTheme")}</Button>
      <div className="flex gap-4">
        <Button
          lang="ar"
          onClick={() => setUserLocale("ar")}
        >
          العربية
        </Button>
        <Button
          lang="en"
          onClick={() => setUserLocale("en")}
        >
          English
        </Button>
      </div>
      {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && (
        <div className="flex gap-3">
          <Show when="signed-out">
            <SignInButton />
            <SignUpButton />
          </Show>
          <Show when="signed-in">
            <UserButton />
          </Show>
        </div>
      )}
    </main>
  );
}
