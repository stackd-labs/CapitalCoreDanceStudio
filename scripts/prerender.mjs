// Runs after `vite build`. Writes one finished HTML file per page, so Google, AI tools and
// link previews get the real text, title and description without running JavaScript.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = resolve('dist')
const ssr = resolve('dist-ssr')
const { render, ROUTES } = await import(pathToFileURL(join(ssr, 'entry-server.js')).href)

// The page's own tags replace these site-wide defaults in index.html.
const DEFAULTS =
  /\s*<title>[\s\S]*?<\/title>|\s*<meta\s+(?:name="(?:description|robots|twitter:[^"]+)"|property="og:[^"]+")[^>]*>|\s*<link\s+rel="canonical"[^>]*>/g
const template = readFileSync(join(dist, 'index.html'), 'utf8').replace(DEFAULTS, '')
const HEAD_TAG = /<title[^>]*>[\s\S]*?<\/title>|<meta [^>]*>|<link [^>]*>|<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/y

function page(path) {
  const html = render(path)
  // React puts the page's head tags first in its output. Move that run into <head>.
  let end = 0
  HEAD_TAG.lastIndex = 0
  while (HEAD_TAG.test(html)) end = HEAD_TAG.lastIndex
  const head = html.slice(0, end)
  const body = html.slice(end)
  for (const [what, re] of [['title', /<title/], ['description', /name="description"/], ['h1', /<h1/]]) {
    if (!re.test(what === 'h1' ? body : head)) throw new Error(`${path}: no ${what} in the built page`)
  }
  return template
    .replace('</head>', () => `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
}

for (const path of ROUTES) {
  const file = join(dist, path === '/' ? 'index.html' : `${path.slice(1)}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page(path))
}
// Vercel serves this, with a real 404 status, for any address that is not a page.
writeFileSync(join(dist, '404.html'), page('/page-not-found'))
rmSync(ssr, { recursive: true, force: true })
console.log(`prerendered ${ROUTES.length} pages + 404`)
