import { expect, test } from "@playwright/test";
test("falls back to Arabic and persists language and theme", async ({ page, context, baseURL }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await context.addCookies([{ name: "NEXT_LOCALE", value: "invalid", url: baseURL! }]);
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading")).toHaveText("مرحبا بالعالم!");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "تبديل المظهر" }).click();
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "English" }).click();
  await expect(html).toHaveAttribute("dir", "ltr");
  await page.reload();
  await page.getByRole("button", { name: "System theme" }).click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Toggle theme" }).click();
  await expect(page.getByRole("heading")).toHaveText("Hello, World!");
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "العربية" }).click();
  await expect(html).toHaveAttribute("lang", "ar");
  expect(errors).toEqual([]);
});

import AxeBuilder from "@axe-core/playwright";
for (const locale of ["ar", "en"]) {
  for (const scheme of ["light", "dark"] as const) {
    test(`${locale} ${scheme} at 320px`, async ({ page, context, baseURL, browserName }) => {
      test.skip(browserName !== "chromium", "WebKit runs the mobile smoke flow");
      await context.addCookies([{ name: "NEXT_LOCALE", value: locale, url: baseURL! }]);
      await page.setViewportSize({ width: 320, height: 680 });
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("data-theme", scheme);
      await page.keyboard.press("Tab");
      const first = page.getByRole("button").first();
      await expect(first).toBeFocused();
      expect(await first.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe("none");
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([]);
      await page.goto("/missing-example");
      await expect(page.getByRole("heading")).toHaveText(locale === "ar" ? "الصفحة غير موجودة" : "Page not found");
      await page.getByRole("link").click();
      await expect(page).toHaveURL("/");
    });
  }
}
