"use client";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { setUserLocale } from "@/services/locale";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export default function Controls() {
  const { resolvedTheme, setTheme } = useTheme();
  const t = useTranslations("Sample");
  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        <Button onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}>{t("toggleTheme")}</Button>
        <Button
          variant="outline"
          onClick={() => setTheme("system")}
        >
          {t("system")}
        </Button>
      </div>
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
    </>
  );
}
