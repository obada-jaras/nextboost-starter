import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
export default function Recovery({ reset }: { reset?: () => void }) {
  const t = useTranslations("Recovery");
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold">{reset ? t("error") : t("missing")}</h1>
      {reset && <Button onClick={reset}>{t("retry")}</Button>}
      <Link
        className="underline"
        href="/"
      >
        {t("home")}
      </Link>
    </main>
  );
}
