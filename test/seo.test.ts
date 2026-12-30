import { test } from 'node:test'
import assert from 'node:assert/strict'
import { INDEXNOW_KEY, PUBLIC_PATHS, llmsTxt, robotsTxt, securityTxt, sitemapXml } from '../src/seo.ts'

const SITE = 'https://carwash.directory'

test('robots stays noindex and points at the sitemap', () => {
  const body = robotsTxt(SITE)
  assert.match(body, /Disallow: \//)
  assert.match(body, /Sitemap: https:\/\/carwash\.directory\/sitemap\.xml/)
  assert.doesNotMatch(body, /Allow: \//)
})

test('sitemap lists every public page and no fake listings', () => {
  const xml = sitemapXml(SITE)
  assert.match(xml, /<urlset /)
  for (const path of PUBLIC_PATHS) {
    assert.ok(xml.includes(`<loc>${SITE}${path === '/' ? '/' : path}</loc>`), path)
  }
  assert.equal([...xml.matchAll(/<loc>/g)].length, PUBLIC_PATHS.length)
})

test('llms.txt and security.txt name the live site', () => {
  assert.match(llmsTxt(SITE), /Carwash\.directory/)
  assert.match(llmsTxt(SITE), /noindex/)
  assert.match(securityTxt(SITE), /Contact: https:\/\/github.com\/pepdek\/carwash\/security\/advisories\/new/)
  assert.match(securityTxt(SITE), /Canonical: https:\/\/carwash\.directory\/.well-known\/security\.txt/)
  assert.equal(INDEXNOW_KEY.length, 32)
})
