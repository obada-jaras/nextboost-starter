# NextBoost Starter

Next.js App Router, TypeScript, Tailwind, next-intl and next-themes with optional Clerk and Convex.
Arabic is the default. English is available on the home page.

## Run locally

Use Node 24 and Bun 1.5.0. From the repository root run:

```sh
bun install --frozen-lockfile
bun run dev
```

Open http://localhost:3000. The public demo works without accounts or environment files.
When creating a project, rename the package and update metadata, messages and branding.

## Enable authentication and data

1. Copy .env.example to .env.local. Set both Clerk keys from a development application. Leave Convex variables empty for Clerk alone.
2. For Convex, enable the Clerk Convex integration with application ID convex. Set CLERK_JWT_ISSUER_DOMAIN to the issuer URL in the Convex development dashboard. Run bunx convex dev to select a development project and populate the deployment URL. If prompted for the issuer during initial setup, set it there and rerun. Restart Next.js.
3. Run bun run codegen against the configured development deployment after backend changes. Commit convex/_generated. Never commit .env.local.
4. Verify sign-in and sign-out with development accounts. The sample viewer.current query returns the authenticated token identifier. Test it with two accounts before releasing a connected app.

For production use separate Clerk keys, Convex URL and issuer. Set public variables before building.
Deploy Convex functions separately. Review existing tasks:get clients and stored data before deploying over an earlier version. This starter removes that function and performs no data migration.

[Clerk and Convex setup](https://docs.convex.dev/auth/clerk)

## Verify

```sh
bun run format-check
bun run lint
bun run typecheck
bun run test
bun run build
bunx playwright install chromium
bun run test:e2e
```

Run browser checks with the public demo configuration. Playwright starts the built server on port 3187.
Use bun run start after building or bun run preview to build and serve together.
Run bun run format to apply formatting. See [project notes](docs/README.md) and [MIT license](LICENSE).
