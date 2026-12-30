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

export function robotsTxt(siteUrl: string): string {
  return [
    'User-agent: *',
    'Disallow: /',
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
  const cities = [
    `- [Austin, TX](${base}/car-wash/austin-tx): Pollen, dust and summer sun are hard on paint.`,
    `- [Denver, CO](${base}/car-wash/denver-co): Road salt, mag chloride and dry air all year.`,
    `- [Tampa, FL](${base}/car-wash/tampa-fl): Salt air, lovebugs and daily thunderstorms.`,
  ].join('\n');
  return `# Carwash.directory

> A simple car wash locator. Search by city or ZIP, read local wash guides, and open each wash’s own website or directions. No sign-ups and no booking fees.

The site is in early launch and currently noindex. City pages are local guides. Real, verified listings are not published yet, and this file does not invent any.

## Main pages

- [Home](${base}/): search by city or ZIP
- [Guides](${base}/guides)
- [Touchless vs. tunnel](${base}/guides/touchless-vs-tunnel-car-wash)
- [Unlimited memberships](${base}/guides/are-unlimited-car-wash-memberships-worth-it): includes a break-even calculator
- [For owners](${base}/for-owners)
- [About](${base}/about)
- [Build log](${base}/build-log)
- [Privacy](${base}/privacy)
- [Terms](${base}/terms)

## City guides

${cities}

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
