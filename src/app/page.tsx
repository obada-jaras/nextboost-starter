import { getTranslations } from "next-intl/server";
import Controls from "./controls";
export default async function Home() {
  const t = await getTranslations("Sample");
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold">{t("greeting")}</h1>
      <Controls />
    </main>
  );
}
