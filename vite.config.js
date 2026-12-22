import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { MESSAGES, handleLeadRequest } from './src/mysellos/lead.js'

const root = fileURLToPath(new URL('.', import.meta.url))

function readBody(req, limit = 8000) {
  return new Promise((resolveBody, reject) => {
    const chunks = []
    let size = 0
    let settled = false
    const fail = (error) => {
      if (settled) return
      settled = true
      reject(error)
    }
    const ok = (value) => {
      if (settled) return
      settled = true
      resolveBody(value)
    }
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > limit) {
        fail(Object.assign(new Error('too_large'), { code: 'TOO_LARGE' }))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => ok(Buffer.concat(chunks).toString('utf8')))
    req.on('error', () => fail(Object.assign(new Error('read_error'), { code: 'READ' })))
  })
}

function mysellosLeadDevPlugin() {
  const attach = (middlewares, mode) => {
    middlewares.use((req, res, next) => {
      const path = (req.url || '').split('?')[0]
      if (path === '/drinkin-v4' || path === '/drinkin-v4/') {
        const query = (req.url || '').includes('?') ? req.url.slice(req.url.indexOf('?')) : ''
        req.url = `/drinkin-v4.html${query}`
        return next()
      }
      if (path === '/drinkin' || path === '/drinkin/') {
        const query = (req.url || '').includes('?') ? req.url.slice(req.url.indexOf('?')) : ''
        req.url = `/drinkin.html${query}`
        return next()
      }
      if (path === '/mysellos' || path === '/mysellos/') {
        req.url = '/mysellos.html'
        return next()
      }
      if (path === '/myreviews' || path === '/myreviews/') {
        const query = (req.url || '').includes('?') ? req.url.slice(req.url.indexOf('?')) : ''
        req.url = `/myreviews.html${query}`
        return next()
      }
      if (path === '/mypage' || path === '/mypage/') {
        const query = (req.url || '').includes('?') ? req.url.slice(req.url.indexOf('?')) : ''
        req.url = `/mypage.html${query}`
        return next()
      }
      if (path !== '/api/mysellos-lead') return next()

      const send = (status, body) => {
        res.statusCode = status
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.setHeader('Cache-Control', 'no-store')
        if (status === 405) res.setHeader('Allow', 'POST')
        res.end(JSON.stringify(body))
      }

      readBody(req)
        .then(async (raw) => {
          const fileEnv = loadEnv(mode, root, '')
          const result = await handleLeadRequest({
            method: req.method,
            contentType: req.headers['content-type'],
            origin: req.headers.origin,
            body: raw,
            env: { ...fileEnv, ...process.env },
          })
          send(result.status, result.body)
        })
        .catch((error) => {
          if (error?.code === 'TOO_LARGE') {
            send(413, { ok: false, error: MESSAGES.large })
            return
          }
          console.error('mysellos lead dev endpoint failed')
          send(500, { ok: false, error: MESSAGES.unavailable })
        })
    })
  }

  return {
    name: 'mysellos-lead-dev',
    configureServer(server) {
      attach(server.middlewares, server.config.mode)
    },
    configurePreviewServer(server) {
      attach(server.middlewares, server.config.mode)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), mysellosLeadDevPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        mysellos: resolve(root, 'mysellos.html'),
        drinkin: resolve(root, 'drinkin.html'),
        drinkinV4: resolve(root, 'drinkin-v4.html'),
        myreviews: resolve(root, 'myreviews.html'),
        mypage: resolve(root, 'mypage.html'),
      },
    },
  },
})
