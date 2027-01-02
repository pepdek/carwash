/** Public IndexNow key. Hosted at /{key}.txt. Indexing stays off until Pep says go. */
export const INDEXNOW_KEY = 'c25242b5c6cb99a05ad2aff06835e53c';

export const PUBLIC_PATHS = [
  '/',
  '/guides',
  '/guides/touchless-vs-tunnel-car-wash',
  '/guides/are-unlimited-car-wash-memberships-worth-it',
  '/car-wash/austin-tx',
  '/car-wash/denver-co',
  '/car-wash/tampa-fl',
  '/car-wash/denver-co/touchless',
  '/build-log',
  '/about',
  '/for-owners',
  '/privacy',
  '/terms',
] as const;

/** Named AI crawlers. Bytespider is omitted on purpose. Groups mirror the site-wide Disallow while the site stays noindex. */
export const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'Amazonbot',
  'meta-externalagent',
] as const;

const DISALLOW_ALL = ['Disallow: /'] as const;

function robotsGroup(agent: string): string[] {
  return [`User-agent: ${agent}`, ...DISALLOW_ALL];
}

export function robotsTxt(siteUrl: string): string {
  return [
    ...robotsGroup('*'),
    ...AI_CRAWLERS.flatMap((agent) => ['', ...robotsGroup(agent)]),
    '',
    `Sitemap: ${siteUrl.replace(/\/$/, '')}/sitemap.xml`,
    '',
  ].join('\n');
}

export function sitemapXml(siteUrl: string): string {
  const base = siteUrl.replace(/\/$/, '');
  const urls = PUBLIC_PATHS.map((path) => `  <url><loc>${base}${path === '/' ? '/' : path}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function llmsTxt(siteUrl: string): string {
  const base = siteUrl.replace(/\/$/, '');
  return `# Carwash.directory

> Carwash.directory is a car wash locator for drivers who want a local wash guide by city or ZIP, and for car wash owners who will be able to claim a listing. City pages cover Austin, Denver, and Tampa with local wash notes. The site currently publishes no business listings, takes no bookings, and charges no booking fees.

The site is in early launch and currently noindex. City pages are local guides until real, verified listings are published.

## Main pages

- [Home](${base}/): search by city or ZIP and open a city guide
- [Guides](${base}/guides): plain-English wash and membership guides

## City guides

- [Austin, TX](${base}/car-wash/austin-tx): pollen, dust and summer sun
- [Denver, CO](${base}/car-wash/denver-co): road salt, mag chloride and dry air
- [Tampa, FL](${base}/car-wash/tampa-fl): salt air, lovebugs and thunderstorms
- [Touchless car washes in Denver](${base}/car-wash/denver-co/touchless): winter touchless guide

## Guides

- [Touchless vs. tunnel car wash](${base}/guides/touchless-vs-tunnel-car-wash)
- [Are unlimited car wash memberships worth it?](${base}/guides/are-unlimited-car-wash-memberships-worth-it): break-even calculator

## About and editorial

- [About](${base}/about): what the locator does, where listings will come from, and how paid placement will work
- [Build log](${base}/build-log): public notes on what has shipped

## For owners

- [For owners](${base}/for-owners): claim a listing; optional paid plans are coming soon

## Legal

- [Privacy](${base}/privacy)
- [Terms](${base}/terms)

## Optional

- [Sitemap](${base}/sitemap.xml)
`;
}

export function securityTxt(siteUrl: string): string {
  const base = siteUrl.replace(/\/$/, '');
  return [
    'Contact: https://github.com/pepdek/carwash/security/advisories/new',
    'Expires: 2027-12-30T00:00:00.000Z',
    'Preferred-Languages: en',
    `Canonical: ${base}/.well-known/security.txt`,
    `Policy: ${base}/privacy`,
    '',
  ].join('\n');
}

export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self'",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');
