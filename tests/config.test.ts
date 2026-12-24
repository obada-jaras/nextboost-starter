import { it, expect } from "vitest";
import { validateConfig } from "../scripts/config.mjs";
import { checkTarget } from "../scripts/target.mjs";
import ar from "../messages/ar.json";
import en from "../messages/en.json";
function signature(messages: Record<string, unknown>): unknown {
  return Object.fromEntries(
    Object.entries(messages).map(([key, value]) => [
      key,
      typeof value === "string"
        ? Array.from(value.matchAll(/\{\s*([\w]+)\s*[,}]/g), (m) => m[1]).sort()
        : signature(value as Record<string, unknown>),
    ])
  );
}
it("matches translation keys and arguments", () => expect(signature(ar)).toEqual(signature(en)));
it("supports public, Clerk and authenticated Convex modes", () => {
  const keys = { NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: "pk", CLERK_SECRET_KEY: "sk" };
  const url = { NEXT_PUBLIC_CONVEX_URL: "https://demo.convex.cloud" };
  validateConfig({});
  validateConfig(keys);
  validateConfig({ ...keys, ...url });
  for (const env of [url, { CLERK_SECRET_KEY: "sk" }, { ...keys, NEXT_PUBLIC_CONVEX_URL: "invalid" }])
    expect(() => validateConfig(env)).toThrow();
});
it("refuses ambiguous and shared Convex targets", () => {
  const env = { CONVEX_DEPLOYMENT: "dev:demo", NEXT_PUBLIC_CONVEX_URL: "https://demo.convex.cloud" };
  expect(checkTarget(env).name).toBe("dev:demo");
  for (const override of [
    { CONVEX_DEPLOYMENT: "prod:demo" },
    { CONVEX_DEPLOYMENT: "anonymous:anonymous-agent" },
    { CONVEX_DEPLOY_KEY: "secret" },
    { NEXT_PUBLIC_CONVEX_URL: "https://other.convex.cloud" },
  ])
    expect(() => checkTarget({ ...env, ...override })).toThrow();
});
