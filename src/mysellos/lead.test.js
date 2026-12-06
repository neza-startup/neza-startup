import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import test from 'node:test'
import { LEAD_SOURCE, LEAD_STAGE, handleLeadRequest } from './lead.js'

const valid = {
  businessType: 'Taquería',
  businessName: 'Taquería El Güero',
  name: 'Ana López',
  whatsapp: '777 123 4567',
  city: 'Cuernavaca',
}

function request(body, extra = {}) {
  return handleLeadRequest({
    method: 'POST',
    contentType: 'application/json',
    origin: 'http://localhost:5173',
    body: JSON.stringify(body),
    env: { MYSELLOS_LEADS_WEBHOOK_URL: 'http://127.0.0.1:9/hook' },
    fetchImpl: async () => ({ ok: true, status: 200 }),
    ...extra,
  })
}

test('rejects non-POST and bad content type without calling the webhook', async () => {
  let called = false
  const fetchImpl = async () => {
    called = true
    return { ok: true, status: 200 }
  }
  const method = await request(valid, { method: 'GET', fetchImpl })
  assert.equal(method.status, 405)
  const type = await request(valid, { contentType: 'text/plain', fetchImpl })
  assert.equal(type.status, 415)
  assert.equal(called, false)
})

test('validates required fields and the phone number', async () => {
  const missing = await request({ ...valid, name: ' ', city: '' })
  assert.equal(missing.status, 400)
  assert.equal(missing.body.fields.name, 'Escribe tu nombre.')
  assert.equal(missing.body.fields.city, 'Escribe tu ciudad.')

  const phone = await request({ ...valid, whatsapp: '123' })
  assert.equal(phone.status, 400)
  assert.match(phone.body.fields.whatsapp, /10 dígitos/)

  const type = await request({ ...valid, businessType: 'Hotel' })
  assert.equal(type.status, 400)
  assert.equal(type.body.fields.businessType, 'Elige el tipo de negocio.')
})

test('returns a clear error and does not throw when the webhook is unset', async () => {
  const result = await request(valid, {
    env: {},
    fetchImpl: async () => {
      throw new Error('should not fetch')
    },
  })
  assert.equal(result.status, 503)
  assert.equal(result.body.ok, false)
  assert.match(result.body.error, /no está configurado/)
})

test('drops honeypot submissions without calling the webhook', async () => {
  const result = await request(
    { ...valid, fax_number: 'https://spam.example' },
    {
      env: {},
      fetchImpl: async () => {
        throw new Error('should not fetch')
      },
    },
  )
  assert.equal(result.status, 200)
  assert.deepEqual(result.body, { ok: true })
})

test('rejects a foreign origin', async () => {
  const result = await request(valid, { origin: 'https://evil.example' })
  assert.equal(result.status, 403)
})

test('forwards the lead to the webhook with source and stage', async () => {
  const received = []
  const server = createServer((req, res) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => {
      received.push(JSON.parse(Buffer.concat(chunks).toString('utf8')))
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end('{"ok":true}')
    })
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const { port } = server.address()

  try {
    const result = await handleLeadRequest({
      method: 'POST',
      contentType: 'application/json; charset=utf-8',
      origin: 'https://mysellos.nezastartup.com',
      body: JSON.stringify({ ...valid, email: 'ana@example.com', source: 'spoofed', stage: 'Otro' }),
      env: { MYSELLOS_LEADS_WEBHOOK_URL: `http://127.0.0.1:${port}/leads` },
    })
    assert.equal(result.status, 200)
    assert.equal(result.body.ok, true)
    assert.equal(received.length, 1)
    assert.equal(received[0].name, 'Ana López')
    assert.equal(received[0].businessName, 'Taquería El Güero')
    assert.equal(received[0].businessType, 'Taquería')
    assert.equal(received[0].whatsapp, '+527771234567')
    assert.equal(received[0].city, 'Cuernavaca')
    assert.equal(received[0].email, 'ana@example.com')
    assert.equal(received[0].source, LEAD_SOURCE)
    assert.equal(received[0].stage, LEAD_STAGE)
    assert.equal(received[0].source, 'mySellos landing')
    assert.equal(received[0].stage, 'Preventa')
    assert.equal(received[0].fax_number, undefined)
  } finally {
    server.close()
  }
})

test('degrades when the webhook responds with an error', async () => {
  const down = await request(valid, {
    fetchImpl: async () => ({ ok: false, status: 500 }),
  })
  assert.equal(down.status, 502)
  const boom = await request(valid, {
    fetchImpl: async () => {
      throw new Error('network')
    },
  })
  assert.equal(boom.status, 502)
  assert.equal(boom.body.ok, false)
})
