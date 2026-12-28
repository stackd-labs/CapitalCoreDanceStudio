import { readFileSync } from 'node:fs'
import { ROUTES, PAGES } from './routes'

const read = (p) => readFileSync(p, 'utf8')
const config = JSON.parse(read('vercel.json'))

test('every page in App.jsx is built, or redirected', () => {
  const inApp = [...read('src/App.jsx').matchAll(/<Route path="([^"]+)"/g)].map((m) => m[1])
  const redirected = config.redirects.map((r) => r.source)
  const missing = inApp.filter((p) => p !== '*' && !p.includes(':') && !PAGES.includes(p) && !redirected.includes(p))
  expect(missing).toEqual([])
})

test('the sitemap lists only pages that are built', () => {
  const urls = [...read('public/sitemap.xml').matchAll(/<loc>https:\/\/www\.capitalcoredance\.com([^<]*)<\/loc>/g)].map((m) => m[1])
  expect(urls.length).toBeGreaterThan(20)
  expect(urls.filter((u) => !ROUTES.includes(u))).toEqual([])
})

test('nothing rewrites unknown addresses to the home page', () => {
  expect(config.rewrites ?? []).toEqual([])
})
