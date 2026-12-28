import { POSTS } from './blog'

// Every page that gets its own HTML file at build time. A route in App.jsx that is missing
// here is a 404 on the live site; src/lib/routes.test.js checks the two agree.
export const PAGES = [
  '/', '/about', '/tuition', '/classes', '/class-levels', '/adult-classes', '/little-movers',
  '/majorette', '/specialty-classes', '/dance-company', '/competition-team', '/recital',
  '/birthdays', '/contact', '/careers', '/faq', '/blog', '/privacy', '/accessibility', '/terms',
]

export const ROUTES = [...PAGES, ...POSTS.map((p) => `/blog/${p.slug}`)]
