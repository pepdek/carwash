# Carwash.directory

Cloudflare Worker (Hono) for https://carwash.directory. The site is **noindex** (X-Robots-Tag header, robots meta tag and robots.txt `Disallow: /`) until the owner says go.

There are no business listings yet. City pages (Austin, Denver, Tampa) are local guides with a "Listings coming soon" note. Never add made-up listings.

## Commands

- `npm ci`
- `npm run check`: type check
- `npx wrangler deploy`: workers.dev preview only, no zone routes
- `npx wrangler deploy --env production`: live site on carwash.directory and www

Deploys read `CLOUDFLARE_API_TOKEN` from the environment. Never commit secrets.
