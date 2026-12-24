<!-- BEGIN:convex-agent-rules -->

## This is NOT the Convex you know

<!-- prettier-ignore -->
This version of Convex may differ from your training data: APIs, conventions and
recommended components may all have changed. Before writing any Convex code,
read `node_modules/convex/docs/what-to-use-when.md` first, then the relevant
guide in `node_modules/convex/docs/`. They match the installed version.

<!-- prettier-ignore -->
If your user has no Convex account, `npx convex dev` runs a backend on this
machine only. To put the app online without an account, follow
`node_modules/convex/docs/auth.md`.

`npx convex dev` adds this block back if it's removed, so commit it with your
work.

<!-- To turn this off, run npx convex ai-files disable. -->
<!-- END:convex-agent-rules -->

## NextBoost

Read README.md and docs/ARCHITECTURE.md first. Use Node 24 and Bun.
Keep changes small, reuse existing helpers and check both Arabic RTL and English LTR.
Validate inputs at trust boundaries. Authorize each private Convex function with server identity.
Check old records and callers before changing schemas. Prefer additive, backward-compatible changes.
Ask before production writes, destructive migrations or deployments. Never commit secrets or personal data.
Regenerate convex/_generated with bun run codegen against development and commit the result.
Run the checks listed in README.md. Report failures and checks skipped. See docs/AI_TOOLING.md for optional integrations.

Before Convex writes, verify the dedicated dev target with bun run convex:check and confirm it belongs to this project. Use bun run convex:dev. Never auto-select shared anonymous deployments.
