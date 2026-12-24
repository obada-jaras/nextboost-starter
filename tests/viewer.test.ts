import { convexTest } from "convex-test";
import { expect, it } from "vitest";
import { api } from "../convex/_generated/api";
const modules = import.meta.glob("../convex/**/*.ts");
it("rejects anonymous access and returns only the caller's identity", async () => {
  const t = convexTest(undefined, modules);
  await expect(t.query(api.viewer.current, {})).rejects.toThrow("Authentication required");
  for (const subject of ["alice", "bob"]) {
    const user = t.withIdentity({
      subject,
      issuer: "https://example.org",
      tokenIdentifier: "https://example.org|" + subject,
    });
    expect(await user.query(api.viewer.current, {})).toBe("https://example.org|" + subject);
  }
});
