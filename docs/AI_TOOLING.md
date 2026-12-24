# Optional tools

Use local, trusted integrations with the minimum required access. Keep credentials and MCP settings outside Git.
Use the CLI checks in the README when tools are unavailable.

- Next.js and Convex skills should match installed versions. Consult node_modules/next/dist/docs and node_modules/convex/docs first.
- Use [Clerk](https://clerk.com/docs/nextjs/getting-started/quickstart) for auth and [next-intl](https://next-intl.dev/docs) for translations. Check RTL in a browser.
- Playwright MCP helps reproduce UI issues. Convex MCP can inspect a development deployment. GitHub MCP helps review diffs and checks.
- For larger refactors optionally index locally with [GitNexus](https://github.com/abhigyanpatwari/GitNexus). Check index freshness before tracing callers. Verify results against source.
- Use shadcn when adding components and Vercel when diagnosing hosted builds.
- For independent reviews ask a code reviewer to check regressions and simplicity, or a security reviewer to check identity, authorization and secret handling. Give each a focused diff and request evidence.
