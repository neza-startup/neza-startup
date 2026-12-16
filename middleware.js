import { next, rewrite } from '@vercel/functions'

const MYSELLOS_HOSTS = new Set([
  'mysellos.nezastartup.com',
  'www.mysellos.nezastartup.com',
])

const HIDDEN_PATHS = new Set([
  '/mysellos',
  '/mysellos/',
  '/mysellos.html',
])

const DRINKIN_HOSTS = new Set([
  'drinkin.nezastartup.com',
  'www.drinkin.nezastartup.com',
])

const DRINKIN_PATHS = new Set([
  '/drinkin',
  '/drinkin/',
  '/drinkin.html',
])

const DRINKIN_V4_PATHS = new Set([
  '/drinkin-v4',
  '/drinkin-v4/',
  '/drinkin-v4.html',
])

const MYREVIEWS_HOSTS = new Set([
  'myreviews.nezastartup.com',
  'www.myreviews.nezastartup.com',
])

const MYREVIEWS_PATHS = new Set([
  '/myreviews',
  '/myreviews/',
  '/myreviews.html',
])

const MYPAGE_HOSTS = new Set([
  'mypage.nezastartup.com',
  'www.mypage.nezastartup.com',
])

const MYPAGE_PATHS = new Set([
  '/mypage',
  '/mypage/',
  '/mypage.html',
])

function hostnameOf(host) {
  return String(host || '')
    .split(':')[0]
    .toLowerCase()
    .replace(/\.$/, '')
}

export function mysellosHiddenOnMainSite(host, pathname) {
  const hostname = hostnameOf(host)
  if (MYSELLOS_HOSTS.has(hostname)) return false
  return HIDDEN_PATHS.has(pathname)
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

export function drinkinHiddenOnMainSite(host, pathname) {
  const hostname = hostnameOf(host)
  if (DRINKIN_HOSTS.has(hostname)) return false
  if (hostname.endsWith('.vercel.app')) return false
  return DRINKIN_PATHS.has(pathname)
}

export function drinkinRewritePath(host, pathname) {
  const hostname = hostnameOf(host)
  if (DRINKIN_HOSTS.has(hostname)) {
    if (pathname.startsWith('/assets/') || pathname.startsWith('/api/')) return null
    if (pathname.startsWith('/drinkin/') && pathname !== '/drinkin/') return null
    if (pathname === '/drinkin-v4.html') return null
    if (pathname.includes('.') && !pathname.endsWith('.html')) return null
    return '/drinkin-v4.html'
  }
  if (hostname.endsWith('.vercel.app') && (pathname === '/drinkin' || pathname === '/drinkin/')) {
    return '/drinkin.html'
  }
  return null
}

export function drinkinV4Hidden(host, pathname) {
  if (!DRINKIN_V4_PATHS.has(pathname)) return false
  const hostname = hostnameOf(host)
  if (DRINKIN_HOSTS.has(hostname)) return false
  if (hostname.endsWith('.vercel.app')) return false
  return true
}

export function drinkinV4RewritePath(host, pathname) {
  if (!hostnameOf(host).endsWith('.vercel.app')) return null
  if (pathname === '/drinkin-v4' || pathname === '/drinkin-v4/') return '/drinkin-v4.html'
  return null
}

export function myreviewsHiddenOnMainSite(host, pathname) {
  const hostname = hostnameOf(host)
  if (MYREVIEWS_HOSTS.has(hostname)) return false
  if (hostname.endsWith('.vercel.app')) return false
  return MYREVIEWS_PATHS.has(pathname)
}

export function myreviewsRewritePath(host, pathname) {
  const hostname = hostnameOf(host)
  if (MYREVIEWS_HOSTS.has(hostname)) {
    if (pathname.startsWith('/assets/') || pathname.startsWith('/api/')) return null
    if (pathname.startsWith('/myreviews/') && pathname !== '/myreviews/') return null
    if (pathname === '/myreviews.html') return null
    if (pathname.includes('.') && !pathname.endsWith('.html')) return null
    return '/myreviews.html'
  }
  if (hostname.endsWith('.vercel.app') && (pathname === '/myreviews' || pathname === '/myreviews/')) {
    return '/myreviews.html'
  }
  return null
}

export function mypageHiddenOnMainSite(host, pathname) {
  const hostname = hostnameOf(host)
  if (MYPAGE_HOSTS.has(hostname)) return false
  if (hostname.endsWith('.vercel.app')) return false
  return MYPAGE_PATHS.has(pathname)
}

export function mypageRewritePath(host, pathname) {
  const hostname = hostnameOf(host)
  if (MYPAGE_HOSTS.has(hostname)) {
    if (pathname.startsWith('/assets/') || pathname.startsWith('/api/')) return null
    if (pathname.startsWith('/mypage/') && pathname !== '/mypage/') return null
    if (pathname === '/mypage.html') return null
    if (pathname.includes('.') && !pathname.endsWith('.html')) return null
    return '/mypage.html'
  }
  if (hostname.endsWith('.vercel.app') && (pathname === '/mypage' || pathname === '/mypage/')) {
    return '/mypage.html'
  }
  return null
}

export const config = {
  matcher: [
    '/mysellos',
    '/mysellos/',
    '/mysellos.html',
    '/myreviews',
    '/myreviews/',
    '/myreviews.html',
    '/mypage',
    '/mypage/',
    '/mypage.html',
    '/((?!assets/|api/|mysellos/|myreviews/|mypage/).*)',
  ],
}

function notFound(request) {
  return rewrite(new URL('/index.html', request.url), {
    status: 404,
    headers: { 'cache-control': 'no-store' },
  })
}

export default function middleware(request) {
  try {
    const url = new URL(request.url)
    const host = request.headers.get('host')
    if (mysellosHiddenOnMainSite(host, url.pathname)) return notFound(request)
    if (drinkinHiddenOnMainSite(host, url.pathname)) return notFound(request)
    if (drinkinV4Hidden(host, url.pathname)) return notFound(request)
    if (myreviewsHiddenOnMainSite(host, url.pathname)) return notFound(request)
    if (mypageHiddenOnMainSite(host, url.pathname)) return notFound(request)
    const destination = mysellosRewritePath(host, url.pathname)
      || drinkinRewritePath(host, url.pathname)
      || drinkinV4RewritePath(host, url.pathname)
      || myreviewsRewritePath(host, url.pathname)
      || mypageRewritePath(host, url.pathname)
    if (!destination) return next()
    return rewrite(destination)
  } catch (error) {
    console.error(`landing middleware failed (${error?.name || 'Error'})`)
    return next()
  }
}
