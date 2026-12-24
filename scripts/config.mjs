export function validateConfig(env) {
  const clerk = env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const url = env.NEXT_PUBLIC_CONVEX_URL;
  if (Boolean(clerk) !== Boolean(env.CLERK_SECRET_KEY)) throw new Error("Configure both Clerk keys");
  if (url && !clerk) throw new Error("Configure Clerk before enabling Convex");
  if (url) {
    const parsed = URL.parse(url);
    if (
      !parsed ||
      parsed.username ||
      parsed.password ||
      parsed.pathname !== "/" ||
      parsed.search ||
      parsed.hash ||
      !(
        parsed.protocol === "https:" ||
        (parsed.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname))
      )
    )
      throw new Error("Expected an HTTPS Convex origin or a local HTTP origin");
  }
}
