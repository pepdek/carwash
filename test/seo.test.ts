import { test } from 'node:test'
import assert from 'node:assert/strict'
import { AI_CRAWLERS, INDEXNOW_KEY, PUBLIC_PATHS, llmsTxt, robotsTxt, securityTxt, sitemapXml } from '../src/seo.ts'

const SITE = 'https://carwash.directory'

test('robots stays noindex and points at the sitemap', () => {
  const body = robotsTxt(SITE)
  assert.match(body, /User-agent: \*\nDisallow: \//)
  assert.match(body, /Sitemap: https:\/\/carwash\.directory\/sitemap\.xml/)
  assert.doesNotMatch(body, /Allow: \//)
  assert.doesNotMatch(body, /Crawl-delay:/)
  assert.doesNotMatch(body, /Bytespider/)
  for (const agent of AI_CRAWLERS) {
    assert.match(body, new RegExp(`User-agent: ${agent}\\nDisallow: /`))
  }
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
  const body = llmsTxt(SITE)
  assert.match(body, /^# Carwash\.directory$/m)
  assert.match(body, /^> /m)
  assert.match(body, /noindex/)
  assert.match(body, /\[Home\]\(https:\/\/carwash\.directory\/\)/)
  assert.match(body, /\/car-wash\/austin-tx/)
  assert.match(body, /\/car-wash\/denver-co/)
  assert.match(body, /\/car-wash\/tampa-fl/)
  assert.match(body, /\/about/)
  assert.match(body, /\/for-owners/)
  assert.match(body, /\/terms/)
  assert.doesNotMatch(body, /\b(best|top)\b/i)
  assert.doesNotMatch(body, /accidentattorney\.directory|landscaping\.directory|everyairlinerule\.com/)
  for (const path of PUBLIC_PATHS) {
    if (path === '/') continue
    assert.ok(body.includes(`${SITE}${path}`), path)
  }
  assert.match(securityTxt(SITE), /Contact: https:\/\/github.com\/pepdek\/carwash\/security\/advisories\/new/)
  assert.match(securityTxt(SITE), /Canonical: https:\/\/carwash\.directory\/.well-known\/security\.txt/)
  assert.equal(INDEXNOW_KEY.length, 32)
})
