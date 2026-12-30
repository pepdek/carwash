# Carwash.directory

Cloudflare Worker (Hono) for https://carwash.directory. The site is **noindex** (X-Robots-Tag header, robots meta tag and robots.txt `Disallow: /`) until the owner says go.

There are no business listings yet. City pages (Austin, Denver, Tampa) are local guides with a "Listings coming soon" note. Never add made-up listings.

Design system: airbnb-inspired tokens in `src/styles.ts`. See `DESIGN.md`.

The D1 database named `carwash-directory` is shared with other sites. Do not change its schema or bindings from this repo.

## Commands

- `npm ci`
- `npm run check`: type check
- `npm test`
- `npx wrangler deploy`: workers.dev preview only, no zone routes
- `npx wrangler deploy --env production`: live site on carwash.directory and www

Deploys read `CLOUDFLARE_API_TOKEN` from the environment. Never commit secrets.

## Launch checklist (still waiting on Pep)

- Keep noindex until real listings exist and Pep says go.
- Add a real domain email and phone if the directory should show contact details.
- Submit `https://carwash.directory/sitemap.xml` in Search Console and Bing after indexing is turned on.
- IndexNow key is hosted at `/c25242b5c6cb99a05ad2aff06835e53c.txt`. Submit URLs only after indexing is on.
- Cloudflare Web Analytics needs a beacon token from the dashboard.
- Microsoft Clarity is optional and needs a Clarity ID.
- Owner claim forms and email capture wait until launch.
- Do not invent prices, reviews, or listings.

## UTM convention

Use lowercase values:

- `utm_source`: the site or app (`google`, `bing`, `x`, `newsletter`)
- `utm_medium`: `cpc`, `organic`, `social`, or `email`
- `utm_campaign`: short campaign name, e.g. `austin-launch`
- `utm_content`: optional creative or link label

Example: `https://carwash.directory/?utm_source=x&utm_medium=social&utm_campaign=early-launch`
