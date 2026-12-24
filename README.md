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
2. For Convex, enable the Clerk Convex integration with application ID convex. Set CLERK_JWT_ISSUER_DOMAIN to the issuer URL in the Convex development dashboard. Follow the safe development target steps below. Restart Next.js.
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
bunx playwright install chromium webkit
bun run test:e2e
```

Run browser checks with the public demo configuration. Playwright starts the built server on port 3187.
Use bun run start after building or bun run preview to build and serve together.
Run bun run format to apply formatting. See [project notes](docs/README.md) and [MIT license](LICENSE).

## Safe development targets

Create a dedicated development deployment in the Convex dashboard. Copy its dev:name and matching
https://name.convex.cloud URL into .env.local. Run `bun run convex:check` to inspect the configured
target offline. Verify ownership in the dashboard. Only then run `bun run convex:dev` to push and watch.
This wrapper supports named cloud development targets only. Direct CLI commands bypass the guard.

## Optional authentication checks

Build with a Clerk development instance and the verified development deployment above.
Set E2E_EMAIL_A and E2E_EMAIL_B in .env.local to two different existing development users.
Run `bun run test:auth` locally. This signs into both accounts, queries Convex and checks anonymous rejection.
Keep these credentials out of public CI. Run `bun run check` for formatting, lint, types and unit tests.

For a private route, call `await auth.protect()` inside the configured Clerk middleware
when `createRouteMatcher(["/dashboard(.*)"])(request)` matches. Require Clerk configuration
for that route and check authorization again in each backend function.
