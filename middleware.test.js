import assert from 'node:assert/strict'
import test from 'node:test'
import { mysellosRewritePath } from './middleware.js'

test('mysellos host serves the landing and leaves the main site alone', () => {
  assert.equal(mysellosRewritePath('mysellos.nezastartup.com', '/'), '/mysellos.html')
  assert.equal(mysellosRewritePath('mysellos.nezastartup.com:443', '/index.html'), '/mysellos.html')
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
