import assert from 'node:assert/strict'
import test from 'node:test'
import middleware, {
  drinkinHiddenOnMainSite,
  drinkinRewritePath,
  drinkinV4Hidden,
  drinkinV4RewritePath,
  mypageHiddenOnMainSite,
  mypageRewritePath,
  myreviewsHiddenOnMainSite,
  myreviewsRewritePath,
  mysellosHiddenOnMainSite,
  mysellosRewritePath,
} from './middleware.js'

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

test('drinkin host serves the landing and leaves other hosts alone', () => {
  assert.equal(drinkinRewritePath('drinkin.nezastartup.com', '/'), '/drinkin-v4.html')
  assert.equal(drinkinRewritePath('drinkin.nezastartup.com:443', '/index.html'), '/drinkin-v4.html')
  assert.equal(drinkinRewritePath('drinkin.nezastartup.com', '/drinkin'), '/drinkin-v4.html')
  assert.equal(drinkinRewritePath('drinkin.nezastartup.com', '/drinkin/'), '/drinkin-v4.html')
  assert.equal(drinkinRewritePath('drinkin.nezastartup.com', '/drinkin.html'), '/drinkin-v4.html')
  assert.equal(drinkinRewritePath('drinkin.nezastartup.com', '/drinkin-v4'), '/drinkin-v4.html')
  assert.equal(drinkinRewritePath('drinkin.nezastartup.com', '/drinkin-v4/'), '/drinkin-v4.html')
  assert.equal(drinkinRewritePath('www.drinkin.nezastartup.com', '/menu'), '/drinkin-v4.html')
  assert.equal(drinkinRewritePath('nezastartup.com', '/'), null)
  assert.equal(drinkinRewritePath('www.nezastartup.com', '/link-in-bio'), null)
  assert.equal(drinkinRewritePath('drinkin.nezastartup.com', '/assets/app.js'), null)
  assert.equal(drinkinRewritePath('drinkin.nezastartup.com', '/api/contact'), null)
  assert.equal(drinkinRewritePath('drinkin.nezastartup.com', '/drinkin/og.png'), null)
  assert.equal(drinkinRewritePath('drinkin.nezastartup.com', '/favicon.svg'), null)
  assert.equal(drinkinRewritePath('drinkin.nezastartup.com', '/drinkin-v4.html'), null)
  assert.equal(drinkinRewritePath('mysellos.nezastartup.com', '/'), null)
  assert.equal(mysellosRewritePath('drinkin.nezastartup.com', '/'), null)
})

test('main-site hosts hide /drinkin and preview hosts expose it', () => {
  for (const host of MAIN_HOSTS) {
    if (host.endsWith('.vercel.app')) {
      assert.equal(drinkinHiddenOnMainSite(host, '/drinkin'), false)
      assert.equal(drinkinHiddenOnMainSite(host, '/drinkin.html'), false)
      assert.equal(drinkinRewritePath(host, '/drinkin'), '/drinkin.html')
      assert.equal(drinkinRewritePath(host, '/drinkin/'), '/drinkin.html')
      assert.equal(drinkinRewritePath(host, '/drinkin.html'), null)
      assert.equal(drinkinRewritePath(host, '/'), null)
    } else {
      assert.equal(drinkinHiddenOnMainSite(host, '/drinkin'), true)
      assert.equal(drinkinHiddenOnMainSite(`${host}:443`, '/drinkin.html'), true)
      assert.equal(drinkinHiddenOnMainSite(host, '/drinkin/'), true)
      assert.equal(drinkinRewritePath(host, '/drinkin'), null)
      assert.equal(drinkinRewritePath(host, '/drinkin.html'), null)
    }
    assert.equal(drinkinHiddenOnMainSite(host, '/'), false)
    assert.equal(drinkinHiddenOnMainSite(host, '/drinkin/og.png'), false)
  }
  assert.equal(drinkinHiddenOnMainSite('drinkin.nezastartup.com', '/drinkin'), false)
  assert.equal(drinkinHiddenOnMainSite('www.drinkin.nezastartup.com', '/'), false)
})

test('main hosts 404 /drinkin without redirecting, preview hosts serve the page', () => {
  for (const host of ['www.nezastartup.com', 'nezastartup.com']) {
    for (const path of ['/drinkin', '/drinkin/', '/drinkin.html']) {
      const response = middleware(new Request(`https://${host}${path}?ref=nav`, { headers: { host } }))
      assert.equal(response.status, 404, `${host} ${path}`)
      assert.equal(response.headers.get('location'), null)
      const target = response.headers.get('x-middleware-rewrite')
      assert.equal(new URL(target).pathname, '/index.html')
    }
  }

  const preview = middleware(new Request('https://neza-startup-git-develop.vercel.app/drinkin', {
    headers: { host: 'neza-startup-git-develop.vercel.app' },
  }))
  assert.equal(preview.status, 200)
  assert.equal(preview.headers.get('location'), null)
  assert.equal(preview.headers.get('x-middleware-rewrite'), '/drinkin.html')

  const previewFile = middleware(new Request('https://neza-startup-git-develop.vercel.app/drinkin.html', {
    headers: { host: 'neza-startup-git-develop.vercel.app' },
  }))
  assert.equal(previewFile.headers.get('x-middleware-next'), '1')

  const live = middleware(new Request('https://drinkin.nezastartup.com/?ref=nav', {
    headers: { host: 'drinkin.nezastartup.com' },
  }))
  assert.equal(live.status, 200)
  assert.equal(live.headers.get('location'), null)
  assert.equal(live.headers.get('x-middleware-rewrite'), '/drinkin-v4.html')
})

test('drinkin v4 is the drinkin host landing and stays hidden on the main site', () => {
  const hiddenHosts = [
    'nezastartup.com',
    'www.nezastartup.com',
  ]
  for (const host of hiddenHosts) {
    for (const path of ['/drinkin-v4', '/drinkin-v4/', '/drinkin-v4.html']) {
      assert.equal(drinkinV4Hidden(host, path), true)
      assert.equal(drinkinV4RewritePath(host, path), null)
      assert.equal(drinkinRewritePath(host, path), null)
      const response = middleware(new Request(`https://${host}${path}`, { headers: { host } }))
      assert.equal(response.status, 404, `${host} ${path}`)
      assert.equal(response.headers.get('location'), null)
      assert.equal(new URL(response.headers.get('x-middleware-rewrite')).pathname, '/index.html')
    }
  }

  for (const host of ['drinkin.nezastartup.com', 'www.drinkin.nezastartup.com']) {
    for (const path of ['/drinkin-v4', '/drinkin-v4/']) {
      assert.equal(drinkinV4Hidden(host, path), false)
      assert.equal(drinkinRewritePath(host, path), '/drinkin-v4.html')
      const response = middleware(new Request(`https://${host}${path}`, { headers: { host } }))
      assert.equal(response.status, 200, `${host} ${path}`)
      assert.equal(response.headers.get('location'), null)
      assert.equal(response.headers.get('x-middleware-rewrite'), '/drinkin-v4.html')
    }
    assert.equal(drinkinV4Hidden(host, '/drinkin-v4.html'), false)
    const file = middleware(new Request(`https://${host}/drinkin-v4.html`, { headers: { host } }))
    assert.equal(file.headers.get('x-middleware-next'), '1')
    assert.equal(file.headers.get('x-middleware-rewrite'), null)
  }

  const previewHost = 'neza-startup-git-develop.vercel.app'
  assert.equal(drinkinV4RewritePath(previewHost, '/drinkin-v4'), '/drinkin-v4.html')
  assert.equal(drinkinV4RewritePath(previewHost, '/drinkin-v4/'), '/drinkin-v4.html')
  assert.equal(drinkinV4RewritePath(previewHost, '/drinkin-v4.html'), null)
  assert.equal(drinkinV4Hidden(previewHost, '/drinkin-v4'), false)
  const preview = middleware(new Request(`https://${previewHost}/drinkin-v4`, { headers: { host: previewHost } }))
  assert.equal(preview.status, 200)
  assert.equal(preview.headers.get('location'), null)
  assert.equal(preview.headers.get('x-middleware-rewrite'), '/drinkin-v4.html')

  const root = middleware(new Request('https://drinkin.nezastartup.com/', {
    headers: { host: 'drinkin.nezastartup.com' },
  }))
  assert.equal(root.headers.get('x-middleware-rewrite'), '/drinkin-v4.html')

  const mainRoot = middleware(new Request('https://www.nezastartup.com/', {
    headers: { host: 'www.nezastartup.com' },
  }))
  assert.equal(mainRoot.headers.get('x-middleware-rewrite'), null)
  assert.equal(mainRoot.headers.get('x-middleware-next'), '1')
})

test('myreviews host serves the landing and leaves other hosts alone', () => {
  assert.equal(myreviewsRewritePath('myreviews.nezastartup.com', '/'), '/myreviews.html')
  assert.equal(myreviewsRewritePath('myreviews.nezastartup.com:443', '/index.html'), '/myreviews.html')
  assert.equal(myreviewsRewritePath('myreviews.nezastartup.com', '/myreviews'), '/myreviews.html')
  assert.equal(myreviewsRewritePath('myreviews.nezastartup.com', '/myreviews/'), '/myreviews.html')
  assert.equal(myreviewsRewritePath('www.myreviews.nezastartup.com', '/algo'), '/myreviews.html')
  assert.equal(myreviewsRewritePath('nezastartup.com', '/'), null)
  assert.equal(myreviewsRewritePath('www.nezastartup.com', '/link-in-bio'), null)
  assert.equal(myreviewsRewritePath('myreviews.nezastartup.com', '/assets/app.js'), null)
  assert.equal(myreviewsRewritePath('myreviews.nezastartup.com', '/api/contact'), null)
  assert.equal(myreviewsRewritePath('myreviews.nezastartup.com', '/myreviews/og.png'), null)
  assert.equal(myreviewsRewritePath('myreviews.nezastartup.com', '/favicon.svg'), null)
  assert.equal(myreviewsRewritePath('myreviews.nezastartup.com', '/myreviews.html'), null)
  assert.equal(myreviewsRewritePath('mysellos.nezastartup.com', '/'), null)
  assert.equal(myreviewsRewritePath('drinkin.nezastartup.com', '/'), null)
  assert.equal(mysellosRewritePath('myreviews.nezastartup.com', '/'), null)
  assert.equal(drinkinRewritePath('myreviews.nezastartup.com', '/'), null)
})

test('main-site hosts hide /myreviews and preview hosts expose it', () => {
  for (const host of MAIN_HOSTS) {
    if (host.endsWith('.vercel.app')) {
      assert.equal(myreviewsHiddenOnMainSite(host, '/myreviews'), false)
      assert.equal(myreviewsHiddenOnMainSite(host, '/myreviews.html'), false)
      assert.equal(myreviewsRewritePath(host, '/myreviews'), '/myreviews.html')
      assert.equal(myreviewsRewritePath(host, '/myreviews/'), '/myreviews.html')
      assert.equal(myreviewsRewritePath(host, '/myreviews.html'), null)
      assert.equal(myreviewsRewritePath(host, '/'), null)
    } else {
      assert.equal(myreviewsHiddenOnMainSite(host, '/myreviews'), true)
      assert.equal(myreviewsHiddenOnMainSite(`${host}:443`, '/myreviews.html'), true)
      assert.equal(myreviewsHiddenOnMainSite(host, '/myreviews/'), true)
      assert.equal(myreviewsRewritePath(host, '/myreviews'), null)
      assert.equal(myreviewsRewritePath(host, '/myreviews.html'), null)
    }
    assert.equal(myreviewsHiddenOnMainSite(host, '/'), false)
    assert.equal(myreviewsHiddenOnMainSite(host, '/myreviews/og.png'), false)
  }
  assert.equal(myreviewsHiddenOnMainSite('myreviews.nezastartup.com', '/myreviews'), false)
  assert.equal(myreviewsHiddenOnMainSite('www.myreviews.nezastartup.com', '/'), false)
})

test('main hosts 404 /myreviews without redirecting, preview hosts serve the page', () => {
  for (const host of ['www.nezastartup.com', 'nezastartup.com']) {
    for (const path of ['/myreviews', '/myreviews/', '/myreviews.html']) {
      const response = middleware(new Request(`https://${host}${path}?ref=nav`, { headers: { host } }))
      assert.equal(response.status, 404, `${host} ${path}`)
      assert.equal(response.headers.get('location'), null)
      const target = response.headers.get('x-middleware-rewrite')
      assert.equal(new URL(target).pathname, '/index.html')
    }
  }

  const preview = middleware(new Request('https://neza-startup-git-develop.vercel.app/myreviews', {
    headers: { host: 'neza-startup-git-develop.vercel.app' },
  }))
  assert.equal(preview.status, 200)
  assert.equal(preview.headers.get('location'), null)
  assert.equal(preview.headers.get('x-middleware-rewrite'), '/myreviews.html')

  const previewFile = middleware(new Request('https://neza-startup-git-develop.vercel.app/myreviews.html', {
    headers: { host: 'neza-startup-git-develop.vercel.app' },
  }))
  assert.equal(previewFile.headers.get('x-middleware-next'), '1')

  const live = middleware(new Request('https://myreviews.nezastartup.com/?ref=nav', {
    headers: { host: 'myreviews.nezastartup.com' },
  }))
  assert.equal(live.status, 200)
  assert.equal(live.headers.get('location'), null)
  assert.equal(live.headers.get('x-middleware-rewrite'), '/myreviews.html')

  const root = middleware(new Request('https://www.nezastartup.com/', {
    headers: { host: 'www.nezastartup.com' },
  }))
  assert.equal(root.headers.get('x-middleware-rewrite'), null)
  assert.equal(root.headers.get('x-middleware-next'), '1')
})

test('mypage host serves the landing and leaves other hosts alone', () => {
  assert.equal(mypageRewritePath('mypage.nezastartup.com', '/'), '/mypage.html')
  assert.equal(mypageRewritePath('mypage.nezastartup.com:443', '/index.html'), '/mypage.html')
  assert.equal(mypageRewritePath('mypage.nezastartup.com', '/mypage'), '/mypage.html')
  assert.equal(mypageRewritePath('mypage.nezastartup.com', '/mypage/'), '/mypage.html')
  assert.equal(mypageRewritePath('www.mypage.nezastartup.com', '/algo'), '/mypage.html')
  assert.equal(mypageRewritePath('nezastartup.com', '/'), null)
  assert.equal(mypageRewritePath('www.nezastartup.com', '/link-in-bio'), null)
  assert.equal(mypageRewritePath('mypage.nezastartup.com', '/assets/app.js'), null)
  assert.equal(mypageRewritePath('mypage.nezastartup.com', '/api/contact'), null)
  assert.equal(mypageRewritePath('mypage.nezastartup.com', '/mypage/favicon.svg'), null)
  assert.equal(mypageRewritePath('mypage.nezastartup.com', '/mypage/og.png'), null)
  assert.equal(mypageRewritePath('mypage.nezastartup.com', '/favicon.svg'), null)
  assert.equal(mypageRewritePath('mypage.nezastartup.com', '/mypage.html'), null)
  assert.equal(mypageRewritePath('mysellos.nezastartup.com', '/'), null)
  assert.equal(mypageRewritePath('myreviews.nezastartup.com', '/'), null)
  assert.equal(myreviewsRewritePath('mypage.nezastartup.com', '/'), null)
  assert.equal(mysellosRewritePath('mypage.nezastartup.com', '/'), null)
})

test('main-site hosts hide /mypage and preview hosts expose it', () => {
  for (const host of MAIN_HOSTS) {
    if (host.endsWith('.vercel.app')) {
      assert.equal(mypageHiddenOnMainSite(host, '/mypage'), false)
      assert.equal(mypageHiddenOnMainSite(host, '/mypage.html'), false)
      assert.equal(mypageRewritePath(host, '/mypage'), '/mypage.html')
      assert.equal(mypageRewritePath(host, '/mypage/'), '/mypage.html')
      assert.equal(mypageRewritePath(host, '/mypage.html'), null)
      assert.equal(mypageRewritePath(host, '/'), null)
    } else {
      assert.equal(mypageHiddenOnMainSite(host, '/mypage'), true)
      assert.equal(mypageHiddenOnMainSite(`${host}:443`, '/mypage.html'), true)
      assert.equal(mypageHiddenOnMainSite(host, '/mypage/'), true)
      assert.equal(mypageRewritePath(host, '/mypage'), null)
      assert.equal(mypageRewritePath(host, '/mypage.html'), null)
    }
    assert.equal(mypageHiddenOnMainSite(host, '/'), false)
    assert.equal(mypageHiddenOnMainSite(host, '/mypage/favicon.svg'), false)
    assert.equal(mypageHiddenOnMainSite(host, '/mypage/og.png'), false)
  }
  assert.equal(mypageHiddenOnMainSite('mypage.nezastartup.com', '/mypage'), false)
  assert.equal(mypageHiddenOnMainSite('www.mypage.nezastartup.com', '/'), false)
})

test('main hosts 404 /mypage without redirecting, preview hosts serve the page', () => {
  for (const host of ['www.nezastartup.com', 'nezastartup.com']) {
    for (const path of ['/mypage', '/mypage/', '/mypage.html']) {
      const response = middleware(new Request(`https://${host}${path}?ref=nav`, { headers: { host } }))
      assert.equal(response.status, 404, `${host} ${path}`)
      assert.equal(response.headers.get('location'), null)
      const target = response.headers.get('x-middleware-rewrite')
      assert.equal(new URL(target).pathname, '/index.html')
    }
  }

  const preview = middleware(new Request('https://neza-startup-git-develop.vercel.app/mypage', {
    headers: { host: 'neza-startup-git-develop.vercel.app' },
  }))
  assert.equal(preview.status, 200)
  assert.equal(preview.headers.get('location'), null)
  assert.equal(preview.headers.get('x-middleware-rewrite'), '/mypage.html')

  const live = middleware(new Request('https://mypage.nezastartup.com/?ref=nav', {
    headers: { host: 'mypage.nezastartup.com' },
  }))
  assert.equal(live.status, 200)
  assert.equal(live.headers.get('location'), null)
  assert.equal(live.headers.get('x-middleware-rewrite'), '/mypage.html')
})
