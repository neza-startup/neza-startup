import { next, rewrite } from '@vercel/functions'

const MYSELLOS_HOSTS = new Set([
  'mysellos.nezastartup.com',
  'www.mysellos.nezastartup.com',
])

export function mysellosRewritePath(host, pathname) {
  const hostname = String(host || '')
    .split(':')[0]
    .toLowerCase()
    .replace(/\.$/, '')
  if (!MYSELLOS_HOSTS.has(hostname)) return null
  if (
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/api/') ||
    pathname.startsWith('/mysellos/')
  ) {
    return null
  }
  if (pathname === '/mysellos.html') return null
  if (pathname.includes('.') && !pathname.endsWith('.html')) return null
  return '/mysellos.html'
}

export const config = {
  matcher: ['/((?!assets/|api/|mysellos/).*)'],
}

export default function middleware(request) {
  try {
    const url = new URL(request.url)
    const destination = mysellosRewritePath(request.headers.get('host'), url.pathname)
    if (!destination) return next()
    return rewrite(destination)
  } catch (error) {
    console.error(`mysellos middleware failed (${error?.name || 'Error'})`)
    return next()
  }
}
