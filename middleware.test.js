import assert from 'node:assert/strict'
import test from 'node:test'
import middleware, { mysellosHiddenOnMainSite, mysellosRewritePath } from './middleware.js'

const MAIN_HOSTS = [
  'www.nezastartup.com',
  'nezastartup.com',
  'neza-startup.vercel.app',
  'neza-startup-git-develop.vercel.app',
]

test('mysellos host serves the landing and leaves the main site alone', () => {
  assert.equal(mysellosRewritePath('mysellos.nezastartup.com', '/'), '/mysellos.html')
  assert.equal(mysellosRewritePath('mysellos.nezastartup.com:443', '/index.html'), '/mysellos.html')
  assert.equal(mysellosRewritePath('mysellos.nezastartup.com', '/mysellos'), '/mysellos.html')
  assert.equal(mysellosRewritePath('mysellos.nezastartup.com', '/mysellos/'), '/mysellos.html')
  assert.equal(mysellosRewritePath('www.mysellos.nezastartup.com', '/algo'), '/mysellos.html')
  assert.equal(mysellosRewritePath('nezastartup.com', '/'), null)
  assert.equal(mysellosRewritePath('www.nezastartup.com', '/link-in-bio'), null)
  assert.equal(mysellosRewritePath('mysellos.nezastartup.com', '/assets/app.js'), null)
  assert.equal(mysellosRewritePath('mysellos.nezastartup.com', '/api/mysellos-lead'), null)
  assert.equal(mysellosRewritePath('mysellos.nezastartup.com', '/mysellos/og.png'), null)
  assert.equal(mysellosRewritePath('mysellos.nezastartup.com', '/favicon.svg'), null)
  assert.equal(mysellosRewritePath('mysellos.nezastartup.com', '/mysellos.html'), null)
  assert.equal(mysellosRewritePath('', '/'), null)
})

test('main-site hosts do not expose the mySellos path', () => {
  for (const host of MAIN_HOSTS) {
    assert.equal(mysellosHiddenOnMainSite(host, '/mysellos'), true)
    assert.equal(mysellosHiddenOnMainSite(`${host}:443`, '/mysellos.html'), true)
    assert.equal(mysellosHiddenOnMainSite(host, '/mysellos/'), true)
    assert.equal(mysellosHiddenOnMainSite(host, '/'), false)
    assert.equal(mysellosHiddenOnMainSite(host, '/mysellos/og.png'), false)
    assert.equal(mysellosHiddenOnMainSite(host, '/api/mysellos-lead'), false)
    assert.equal(mysellosRewritePath(host, '/mysellos'), null)
    assert.equal(mysellosRewritePath(host, '/mysellos.html'), null)
  }
  assert.equal(mysellosHiddenOnMainSite('mysellos.nezastartup.com', '/mysellos'), false)
  assert.equal(mysellosHiddenOnMainSite('mysellos.nezastartup.com', '/mysellos.html'), false)
  assert.equal(mysellosHiddenOnMainSite('www.mysellos.nezastartup.com', '/'), false)
})

test('hidden paths return the main document as 404 and do not redirect', () => {
  for (const host of MAIN_HOSTS) {
    for (const path of ['/mysellos', '/mysellos/', '/mysellos.html']) {
      const response = middleware(new Request(`https://${host}${path}?ref=nav`, { headers: { host } }))
      assert.equal(response.status, 404, `${host} ${path}`)
      assert.equal(response.headers.get('location'), null)
      const target = response.headers.get('x-middleware-rewrite')
      assert.equal(new URL(target).pathname, '/index.html')
    }
  }
})

test('the subdomain still rewrites to the landing', () => {
  const response = middleware(new Request('https://mysellos.nezastartup.com/?ref=nav', {
    headers: { host: 'mysellos.nezastartup.com' },
  }))
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('location'), null)
  assert.equal(response.headers.get('x-middleware-rewrite'), '/mysellos.html')

  const file = middleware(new Request('https://mysellos.nezastartup.com/mysellos.html', {
    headers: { host: 'mysellos.nezastartup.com' },
  }))
  assert.equal(file.headers.get('x-middleware-next'), '1')
  assert.equal(file.headers.get('x-middleware-rewrite'), null)
})
