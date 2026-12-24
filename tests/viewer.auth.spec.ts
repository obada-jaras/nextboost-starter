import { clerk, clerkSetup } from "@clerk/testing/playwright";
import { expect, test } from "@playwright/test";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../convex/_generated/api";
import { checkTarget } from "../scripts/target.mjs";

test("two Clerk accounts receive distinct Convex identities and sign out", async ({ page }) => {
  const { url } = checkTarget(process.env);
  const emails = [process.env.E2E_EMAIL_A, process.env.E2E_EMAIL_B];
  if (!emails[0] || !emails[1] || emails[0] === emails[1] || !process.env.CLERK_SECRET_KEY?.startsWith("sk_test_"))
    throw new Error("Use two dedicated users and Clerk development keys");
  await clerkSetup({ publishableKey: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY });
  const client = new ConvexHttpClient(url);
  const identities = new Set<string>();
  await page.goto("/");
  for (const emailAddress of emails) {
    await clerk.signIn({ page, emailAddress: emailAddress! });
    const token = await page.evaluate(() => window.Clerk.session?.getToken({ template: "convex" }));
    if (!token) throw new Error("Missing Convex JWT");
    client.setAuth(token);
    identities.add(await client.query(api.viewer.current, {}));
    await clerk.signOut({ page });
    await expect.poll(() => page.evaluate(() => Boolean(window.Clerk.session))).toBe(false);
    client.clearAuth();
    await expect(client.query(api.viewer.current, {})).rejects.toThrow("Authentication required");
  }
  expect(identities.size).toBe(2);
});
