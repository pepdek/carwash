import { Hono } from 'hono';
import { withAnalytics } from './analytics';
import { CITIES, cityBySlug, type WashType } from './data';
import { CityPage, Home, NotFound, SearchPage, TypeCityPage } from './pages';
import { About, BuildLog, ForOwners, GuideMembership, GuideTouchless, GuidesIndex, Privacy, Terms } from './content';

type Env = { Bindings: { ASSETS: Fetcher; SITE_URL: string; GA_MEASUREMENT_ID?: string } };
const app = new Hono<Env>();

// The whole site is noindex until the owner says go: header, meta tag (in layout) and robots.txt.
app.use('*', async (c, next) => {
  await next();
  c.res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  c.res.headers.set('X-Content-Type-Options', 'nosniff');
  c.res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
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

app.get('/robots.txt', (c) => c.text('User-agent: *\nDisallow: /\n'));
app.get('/fonts/*', (c) => c.env.ASSETS.fetch(c.req.raw).then((r) => new Response(r.body, { status: r.status, headers: { 'content-type': 'font/woff2', 'cache-control': 'public, max-age=31536000, immutable' } })));
app.get('/favicon.svg', (c) => c.env.ASSETS.fetch(c.req.raw).then((r) => new Response(r.body, { status: r.status, headers: { 'content-type': 'image/svg+xml', 'cache-control': 'public, max-age=86400' } })));

const u = (c: { env: { SITE_URL: string } }) => c.env.SITE_URL;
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
