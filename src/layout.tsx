import type { Child } from 'hono/jsx';
import { raw } from 'hono/html';
import { CSS } from './styles';
import { CITIES, SITE } from './data';

export const ld = (obj: unknown) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj).replace(/</g, '\\u003c') }} />
);

export const Icon = ({ name }: { name: string }) => {
  const p: Record<string, string> = {
    tunnel: 'M3 20V11a9 9 0 0 1 18 0v9M7 20v-5h10v5M9 11.5h.01M15 11.5h.01',
    touchless: 'M12 3s6 6.2 6 10.5a6 6 0 0 1-12 0C6 9.2 12 3 12 3zM9.5 14a2.5 2.5 0 0 0 2.5 2.5',
    'self-serve': 'M4 14h9l3-3h4v4l-3 2H4zM7 14v5M3 19h6M18 7l1.5-2M21 9l2-.5',
    'hand-wash': 'M5 11a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM9 14h.01M12 15h.01M15 14h.01M8 6V4m4 2V3m4 3V4',
    detailing: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
    membership: 'M18.2 8c-3.3 0-4.7 4-6.2 4s-2.9-4-6.2-4a4 4 0 1 0 0 8c3.3 0 4.7-4 6.2-4s2.9 4 6.2 4a4 4 0 1 0 0-8z',
    clock: 'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3',
    pin: 'M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    out: 'M7 17 17 7M8 7h9v9',
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d={p[name]} />
    </svg>
  );
};

export const LogoMark = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <rect width="32" height="32" rx="10" fill="#d70466" />
    <path d="M16 6.5s6 6 6 10.2a6 6 0 0 1-12 0C10 12.5 16 6.5 16 6.5z" fill="#fff" />
  </svg>
);

type Crumb = { name: string; path: string };
export type PageProps = {
  title: string; description: string; path: string; current?: string; crumbs?: Crumb[]; schema?: unknown[]; children?: Child; preload?: boolean;
};

export const Shell = (p: PageProps & { siteUrl: string }) => {
  const url = p.siteUrl + p.path;
  const image = p.siteUrl + '/og.jpg';
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: SITE, url: p.siteUrl + '/',
    description: 'A car wash locator. Find tunnel, touchless, self-serve and hand-wash locations and link straight to each wash.',
  };
  const crumbLd = p.crumbs && {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: p.crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: p.siteUrl + c.path })),
  };
  const nav = (href: string, label: string, opt = true) => (
    <a href={href} class={opt ? 'opt' : ''} aria-current={p.current === href ? 'page' : undefined}>{label}</a>
  );
  return (
    <>
      {raw('<!DOCTYPE html>')}
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{p.title}</title>
          <meta name="description" content={p.description} />
          <meta name="robots" content="noindex, nofollow" />
          <link rel="canonical" href={url} />
          <meta name="theme-color" content="#ffffff" />
          <meta property="og:title" content={p.title} />
          <meta property="og:description" content={p.description} />
          <meta property="og:type" content="website" />
          <meta property="og:url" content={url} />
          <meta property="og:image" content={image} />
          <meta property="og:image:type" content="image/jpeg" />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content="Carwash.directory: find a car wash near you" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={p.title} />
          <meta name="twitter:description" content={p.description} />
          <meta name="twitter:image" content={image} />
          <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
          <link rel="preload" href="/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
          <style dangerouslySetInnerHTML={{ __html: CSS }} />
          {ld(org)}
          {crumbLd && ld(crumbLd)}
          {(p.schema ?? []).map((s) => ld(s))}
        </head>
        <body>
          <a class="skip" href="#main">Skip to content</a>
          <div class="preview" role="note"><b>Early launch.</b> City listings are coming soon. Not indexed by search engines.</div>
          <header class="hdr">
            <div class="wrap">
              <a class="logo" href="/" aria-label="Carwash.directory home"><LogoMark /><span class="full">Carwash<em>.directory</em></span><span class="short">Carwash</span></a>
              <nav class="nav" aria-label="Main">
                {nav('/#cities', 'Cities')}
                {nav('/guides', 'Guides')}
                {nav('/build-log', 'Build log')}
                <a class="btn btn-ghost btn-sm" href="/for-owners">For owners</a>
              </nav>
            </div>
          </header>
          <main id="main">{p.children}</main>
          <footer class="ftr">
            <div class="wrap">
              <div class="cols">
                <div>
                  <a class="logo" href="/"><LogoMark /><span>Carwash<em>.directory</em></span></a>
                  <p>A simple car wash locator. We point you to the wash’s own website and to directions. No middleman, no booking fees.</p>
                </div>
                <div><h2>Find a wash</h2><ul>{CITIES.map((c) => <li><a href={`/car-wash/${c.slug}`}>Car washes in {c.name}</a></li>)}<li><a href="/car-wash/denver-co/touchless">Touchless in Denver</a></li></ul></div>
                <div><h2>Learn</h2><ul><li><a href="/guides/touchless-vs-tunnel-car-wash">Touchless vs. tunnel</a></li><li><a href="/guides/are-unlimited-car-wash-memberships-worth-it">Are memberships worth it?</a></li><li><a href="/build-log">Build log</a></li></ul></div>
                <div><h2>Company</h2><ul><li><a href="/about">About</a></li><li><a href="/for-owners">For owners</a></li><li><a href="/privacy">Privacy</a></li><li><a href="/terms">Terms</a></li></ul></div>
              </div>
              <div class="fine">© 2026 {SITE}. Early launch: city listings coming soon. Paid placements are always labeled.</div>
            </div>
          </footer>
        </body>
      </html>
    </>
  );
};

export const PageHead = ({ crumbs, children }: { crumbs: Crumb[]; children?: Child }) => (
  <div class="page-head">
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb">
        <ol>{crumbs.map((c, i) => <li>{i < crumbs.length - 1 ? <a href={c.path}>{c.name}</a> : <span aria-current="page">{c.name}</span>}</li>)}</ol>
      </nav>
      {children}
    </div>
  </div>
);

export const Faq = ({ items }: { items: { q: string; a: string }[] }) => (
  <div class="faq">
    {items.map((f) => <details><summary>{f.q}</summary><p>{f.a}</p></details>)}
  </div>
);
export const faqLd = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
