import assert from 'node:assert/strict'
import test from 'node:test'
import { mysellosHiddenOnMainSite, mysellosRewritePath } from './middleware.js'

const MAIN_HOSTS = ['www.nezastartup.com', 'nezastartup.com', 'neza-startup.vercel.app']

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
