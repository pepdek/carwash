// Google Analytics 4. Copied from pepdek/accidentattorney-directory src/lib/format.ts
// (analyticsScript, gaContactAttrs) so every directory sends the same events.
// gtag.js loads only on the production hostname (the hostname of SITE_URL), so previews,
// *.workers.dev and www never send data. Events carry a method and a firm slug, never
// names, emails, phone numbers or form text.

/**
 * True only when the request hostname is the hostname of SITE_URL.
 * Preview hosts such as *.workers.dev, and www when SITE_URL is the apex, are not production.
 */
export function isProductionRequest(requestUrl: string, siteUrl: string | undefined): boolean {
  if (!siteUrl) return false
  try {
    return new URL(requestUrl).hostname.toLowerCase() === new URL(siteUrl).hostname.toLowerCase()
  } catch {
    return false
  }
}

/** Returns the GA4 ID only on the production host, so previews never send data. */
export function analyticsId(requestUrl: string, env: { SITE_URL?: string; GA_MEASUREMENT_ID?: string }): string | null {
  const id = (env.GA_MEASUREMENT_ID ?? '').trim()
  if (!/^G-[A-Z0-9]+$/.test(id)) return null
  return isProductionRequest(requestUrl, env.SITE_URL) ? id : null
}

export function analyticsScript(id: string): string {
  return [
    'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}',
    `gtag('js',new Date());gtag('config','${id}');`,
    "document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-ga-event]');",
    "if(a)gtag('event',a.dataset.gaEvent,{method:a.dataset.gaMethod,firm:a.dataset.gaFirm})});",
  ].join('')
}

export type ContactMethod = 'phone' | 'email' | 'website'

/** Attributes a tag manager can map to a GA4 event without an inline script. */
export function gaContactAttrs(method: ContactMethod, firmSlug: string): {
  'data-ga-event': 'firm_contact'
  'data-ga-method': ContactMethod
  'data-ga-firm': string
} {
  return {
    'data-ga-event': 'firm_contact',
    'data-ga-method': method,
    'data-ga-firm': firmSlug,
  }
}

/** The two script tags, inserted just before </body>. Returns the page unchanged if it has no </body>. */
export function injectAnalytics(html: string, id: string): string {
  const at = html.lastIndexOf('</body>')
  if (at === -1) return html
  const tags =
    `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>` +
    `<script>${analyticsScript(id)}</script>`
  return html.slice(0, at) + tags + html.slice(at)
}

/**
 * Rewrites an HTML response to load GA4 when the request is for the production host.
 * Any other response (non-GET, non-HTML, preview host, no ID) is returned as is.
 */
export async function withAnalytics(
  request: Request,
  response: Response,
  env: { SITE_URL?: string; GA_MEASUREMENT_ID?: string },
): Promise<Response> {
  if (request.method !== 'GET') return response
  const id = analyticsId(request.url, env)
  if (!id) return response
  if (!(response.headers.get('content-type') ?? '').toLowerCase().includes('text/html')) return response
  const html = await response.text()
  const headers = new Headers(response.headers)
  headers.delete('content-length')
  return new Response(injectAnalytics(html, id), { status: response.status, statusText: response.statusText, headers })
}
