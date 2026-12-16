import { test } from 'node:test'
import assert from 'node:assert/strict'
import { analyticsId, gaContactAttrs, injectAnalytics, withAnalytics } from '../src/analytics.ts'

const SITE = 'https://example.directory'
const env = { SITE_URL: SITE, GA_MEASUREMENT_ID: 'G-TEST123' }
const page = '<!doctype html><html><body><p>hi</p></body></html>'
const html = () => new Response(page, { headers: { 'content-type': 'text/html; charset=UTF-8', 'x-robots-tag': 'noindex' } })

test('GA ID only on the production hostname', () => {
  assert.equal(analyticsId(`${SITE}/x`, env), 'G-TEST123')
  assert.equal(analyticsId('https://www.example.directory/', env), null)
  assert.equal(analyticsId('https://example-directory.pep.workers.dev/', env), null)
  assert.equal(analyticsId('http://127.0.0.1:8787/', env), null)
  assert.equal(analyticsId(`${SITE}/`, { SITE_URL: SITE }), null)
  assert.equal(analyticsId(`${SITE}/`, { SITE_URL: SITE, GA_MEASUREMENT_ID: "G-1');alert(1)//" }), null)
})

test('tag goes in before </body>', () => {
  const out = injectAnalytics(page, 'G-TEST123')
  assert.match(out, /googletagmanager\.com\/gtag\/js\?id=G-TEST123"><\/script><script>window\.dataLayer.*<\/script><\/body>/)
  assert.equal(injectAnalytics('<p>no body</p>', 'G-TEST123'), '<p>no body</p>')
})

test('middleware rewrites production HTML only', async () => {
  const prod = await withAnalytics(new Request(`${SITE}/`), html(), env)
  const body = await prod.text()
  assert.ok(body.includes('gtag/js?id=G-TEST123'))
  assert.equal(prod.headers.get('x-robots-tag'), 'noindex')

  const preview = await withAnalytics(new Request('https://x.workers.dev/'), html(), env)
  assert.ok(!(await preview.text()).includes('gtag'))

  const css = new Response('body{}', { headers: { 'content-type': 'text/css' } })
  assert.equal(await withAnalytics(new Request(`${SITE}/styles.css`), css, env), css)

  const head = html()
  assert.equal(await withAnalytics(new Request(`${SITE}/`, { method: 'HEAD' }), head, env), head)
})

test('contact attributes carry only method and slug', () => {
  assert.deepEqual(gaContactAttrs('phone', 'acme-wealth'), {
    'data-ga-event': 'firm_contact',
    'data-ga-method': 'phone',
    'data-ga-firm': 'acme-wealth',
  })
})
