# Architecture

Next.js App Router renders the root layout per request. The locale service validates NEXT_LOCALE
before loading messages. The layout sets document direction and Clerk translations. next-themes
sets data-theme on the root. Keep Tailwind dark variants aligned with that attribute.

The public page works without credentials. When enabled, src/proxy.ts supplies Clerk session context.
The layout nests ConvexProviderWithClerk under ClerkProvider. Convex verifies tokens using
convex/auth.config.ts. viewer.current reads the verified caller's token identifier. No tables are required.
For private records derive ownership on the server and use indexed, bounded reads. UI visibility is never authorization.
