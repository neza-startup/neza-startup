import { next, rewrite } from '@vercel/functions'

const MYSELLOS_HOSTS = new Set([
  'mysellos.nezastartup.com',
  'www.mysellos.nezastartup.com',
])

const MAIN_SITE_HOSTS = new Set([
  'www.nezastartup.com',
  'nezastartup.com',
  'neza-startup.vercel.app',
])

const MAIN_SITE_HIDDEN_PATHS = new Set([
  '/mysellos',
  '/mysellos/',
  '/mysellos.html',
])

function hostnameOf(host) {
  return String(host || '')
    .split(':')[0]
    .toLowerCase()
    .replace(/\.$/, '')
}

export function mysellosHiddenOnMainSite(host, pathname) {
  const hostname = hostnameOf(host)
  return MAIN_SITE_HOSTS.has(hostname) && MAIN_SITE_HIDDEN_PATHS.has(pathname)
}

export function mysellosRewritePath(host, pathname) {
  const hostname = hostnameOf(host)
  if (!MYSELLOS_HOSTS.has(hostname)) return null
  if (pathname.startsWith('/assets/') || pathname.startsWith('/api/')) return null
  if (pathname.startsWith('/mysellos/') && pathname !== '/mysellos/') return null
  if (pathname === '/mysellos.html') return null
  if (pathname.includes('.') && !pathname.endsWith('.html')) return null
  return '/mysellos.html'
}

export const config = {
  matcher: [
    '/mysellos',
    '/mysellos/',
    '/mysellos.html',
    '/((?!assets/|api/|mysellos/).*)',
  ],
}

function notFound() {
  return new Response('Not Found', {
    status: 404,
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}

export default function middleware(request) {
  try {
    const url = new URL(request.url)
    const host = request.headers.get('host')
    if (mysellosHiddenOnMainSite(host, url.pathname)) return notFound()
    const destination = mysellosRewritePath(host, url.pathname)
    if (!destination) return next()
    return rewrite(destination)
  } catch (error) {
    console.error(`mysellos middleware failed (${error?.name || 'Error'})`)
    return next()
  }
}
