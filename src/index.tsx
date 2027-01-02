import { Hono } from 'hono';
import { withAnalytics } from './analytics';
import { CITIES, cityBySlug, type WashType } from './data';
import { CityPage, Home, NotFound, SearchPage, TypeCityPage } from './pages';
import { About, BuildLog, ForOwners, GuideMembership, GuideTouchless, GuidesIndex, Privacy, Terms } from './content';
import { CONTENT_SECURITY_POLICY, INDEXNOW_KEY, llmsTxt, robotsTxt, securityTxt, sitemapXml } from './seo';

type Env = { Bindings: { ASSETS: Fetcher; SITE_URL: string; GA_MEASUREMENT_ID?: string } };
const app = new Hono<Env>();

const asset = (c: { env: { ASSETS: Fetcher }; req: { raw: Request } }, type: string, cache: string) =>
  c.env.ASSETS.fetch(c.req.raw).then((r) => new Response(r.body, { status: r.status, headers: { 'content-type': type, 'cache-control': cache } }));

// The whole site is noindex until the owner says go: header, meta tag (in layout) and robots.txt.
app.use('*', async (c, next) => {
  await next();
  c.res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  c.res.headers.set('X-Content-Type-Options', 'nosniff');
  c.res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  c.res.headers.set('X-Frame-Options', 'DENY');
  c.res.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  c.res.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  c.res.headers.set('Content-Security-Policy', CONTENT_SECURITY_POLICY);
});

// GA4 on the production hostname only (see src/analytics.ts). Previews and workers.dev get no tag.
// Listing contact links should spread gaContactAttrs('phone' | 'email' | 'website', slug) when listings ship.
app.use('*', async (c, next) => {
  await next();
  const res = await withAnalytics(c.req.raw, c.res, c.env);
  if (res !== c.res) {
    c.res = undefined;
    c.res = res;
  }
});

const u = (c: { env: { SITE_URL: string } }) => c.env.SITE_URL;
app.get('/robots.txt', (c) => c.text(robotsTxt(u(c))));
app.get('/sitemap.xml', (c) => c.body(sitemapXml(u(c)), 200, { 'content-type': 'application/xml; charset=utf-8' }));
app.get('/llms.txt', (c) =>
  c.body(llmsTxt(u(c)), 200, {
    'content-type': 'text/plain; charset=utf-8',
    'cache-control': 'public, max-age=3600',
  }),
);
app.get('/.well-known/security.txt', (c) => c.text(securityTxt(u(c))));
app.get('/security.txt', (c) => c.redirect('/.well-known/security.txt', 301));
app.get(`/${INDEXNOW_KEY}.txt`, (c) => c.text(INDEXNOW_KEY));
app.get('/fonts/*', (c) => asset(c, 'font/woff2', 'public, max-age=31536000, immutable'));
app.get('/favicon.svg', (c) => asset(c, 'image/svg+xml', 'public, max-age=31536000, immutable'));
app.get('/og.jpg', (c) => asset(c, 'image/jpeg', 'public, max-age=31536000, immutable'));

app.get('/', (c) => c.html(<Home siteUrl={u(c)} />));
app.get('/search', (c) => {
  const q = (c.req.query('q') ?? '').trim();
  const lower = q.toLowerCase();
  const hit = CITIES.find((x) => lower && (lower.includes(x.name.toLowerCase()) || x.zips.includes(lower.replace(/\D/g, '').slice(0, 5))));
  if (hit) return c.redirect(`/car-wash/${hit.slug}`, 302);
  return c.html(<SearchPage siteUrl={u(c)} q={q.slice(0, 60)} />);
});
app.get('/car-wash/:city', (c) => {
  const city = cityBySlug(c.req.param('city'));
  return city ? c.html(<CityPage siteUrl={u(c)} city={city} />) : c.html(<NotFound siteUrl={u(c)} />, 404);
});
app.get('/car-wash/:city/:type', (c) => {
  const city = cityBySlug(c.req.param('city'));
  const type = c.req.param('type') as WashType;
  if (city?.slug === 'denver-co' && type === 'touchless') return c.html(<TypeCityPage siteUrl={u(c)} city={city} type={type} />);
  return c.html(<NotFound siteUrl={u(c)} />, 404);
});
app.get('/guides', (c) => c.html(<GuidesIndex siteUrl={u(c)} />));
app.get('/guides/touchless-vs-tunnel-car-wash', (c) => c.html(<GuideTouchless siteUrl={u(c)} />));
app.get('/guides/are-unlimited-car-wash-memberships-worth-it', (c) => c.html(<GuideMembership siteUrl={u(c)} />));
app.get('/build-log', (c) => c.html(<BuildLog siteUrl={u(c)} />));
app.get('/about', (c) => c.html(<About siteUrl={u(c)} />));
app.get('/for-owners', (c) => c.html(<ForOwners siteUrl={u(c)} />));
app.get('/privacy', (c) => c.html(<Privacy siteUrl={u(c)} />));
app.get('/terms', (c) => c.html(<Terms siteUrl={u(c)} />));
app.notFound((c) => c.html(<NotFound siteUrl={u(c)} />, 404));

export default app;
