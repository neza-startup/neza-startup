export const BUSINESS_TYPES = [
  'Cafetería',
  'Taquería',
  'Panadería',
  'Barbería',
  'Restaurante',
  'Estética',
  'Otro',
]

export const LEAD_SOURCE = 'mySellos landing'
export const LEAD_STAGE = 'Preventa'

const NAME = /^[\p{L}][\p{L}\s'.’-]{1,79}$/u
const BUSINESS = /^[\p{L}0-9][\p{L}0-9\s&'’.+-]{1,99}$/u
const CITY = /^[\p{L}][\p{L}\s'.’-]{1,59}$/u
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const MESSAGES = {
  method: 'Método no permitido.',
  origin: 'No pudimos enviar el formulario desde este sitio.',
  type: 'El contenido debe ser JSON.',
  read: 'No pudimos leer la solicitud.',
  large: 'La solicitud es demasiado grande.',
  invalid: 'Revisa los datos e inténtalo de nuevo.',
  unset: 'El registro de preventa no está configurado todavía. Escríbenos por WhatsApp y te apartamos el lugar.',
  forward: 'No pudimos guardar tu lugar. Inténtalo de nuevo en un momento o escríbenos por WhatsApp.',
  unavailable: 'No pudimos enviar tus datos. Inténtalo de nuevo o escríbenos por WhatsApp.',
}

function asText(value) {
  if (typeof value !== 'string') return ''
  let cleaned = ''
  for (const char of value) {
    const code = char.charCodeAt(0)
    if (code > 31 && code !== 127) cleaned += char
  }
  return cleaned.replace(/\s+/g, ' ').trim()
}

export function normalizePhone(value) {
  const digits = asText(String(value ?? '')).replace(/\D/g, '')
  if (digits.length === 10) return `+52${digits}`
  if (digits.length === 12 && digits.startsWith('52')) return `+${digits}`
  if (digits.length === 13 && digits.startsWith('521')) return `+52${digits.slice(3)}`
  return ''
}

export function originAllowed(origin) {
  if (!origin) return true
  let host = ''
  try {
    host = new URL(origin).hostname.toLowerCase()
  } catch {
    return false
  }
  if (host === 'localhost' || host === '127.0.0.1') return true
  if (
    host === 'nezastartup.com' ||
    host === 'www.nezastartup.com' ||
    host === 'mysellos.nezastartup.com' ||
    host === 'www.mysellos.nezastartup.com'
  ) {
    return true
  }
  return host.endsWith('.vercel.app')
}

export function validateLead(input) {
  const data = input && typeof input === 'object' && !Array.isArray(input) ? input : {}
  if (asText(data.fax_number)) return { ok: true, dropped: true }

  const fields = {}
  const businessType = asText(data.businessType)
  const businessName = asText(data.businessName)
  const name = asText(data.name)
  const city = asText(data.city)
  const whatsapp = normalizePhone(data.whatsapp)
  const email = asText(data.email).toLowerCase()

  if (!BUSINESS_TYPES.includes(businessType)) fields.businessType = 'Elige el tipo de negocio.'
  if (!BUSINESS.test(businessName)) fields.businessName = 'Escribe el nombre de tu negocio.'
  if (!NAME.test(name)) fields.name = 'Escribe tu nombre.'
  if (!whatsapp) fields.whatsapp = 'Escribe un WhatsApp de 10 dígitos.'
  if (!CITY.test(city)) fields.city = 'Escribe tu ciudad.'
  if (email && (email.length > 120 || !EMAIL.test(email))) fields.email = 'Escribe un correo válido.'

  if (Object.keys(fields).length > 0) return { ok: false, fields }

  const lead = {
    name,
    businessName,
    businessType,
    whatsapp,
    city,
    source: LEAD_SOURCE,
    stage: LEAD_STAGE,
    submittedAt: new Date().toISOString(),
  }
  if (email) lead.email = email
  return { ok: true, lead }
}

function webhookUrl(env) {
  const raw = String(env?.MYSELLOS_LEADS_WEBHOOK_URL || '').trim()
  if (!raw) return { missing: true }
  let url
  try {
    url = new URL(raw)
  } catch {
    return { invalid: true }
  }
  const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1'
  if (url.protocol === 'https:' || (url.protocol === 'http:' && local)) return { url }
  return { invalid: true }
}

export async function processLead(input, env, fetchImpl = fetch) {
  const validated = validateLead(input)
  if (validated.dropped) return { status: 200, body: { ok: true } }
  if (!validated.ok) {
    return { status: 400, body: { ok: false, error: MESSAGES.invalid, fields: validated.fields } }
  }

  const webhook = webhookUrl(env)
  if (webhook.missing || webhook.invalid) {
    console.error(webhook.missing ? 'mysellos lead: MYSELLOS_LEADS_WEBHOOK_URL is not set' : 'mysellos lead: webhook URL is invalid')
    return { status: 503, body: { ok: false, error: MESSAGES.unset } }
  }

  try {
    const response = await fetchImpl(webhook.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(validated.lead),
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) {
      console.error(`mysellos lead: webhook responded ${response.status}`)
      return { status: 502, body: { ok: false, error: MESSAGES.forward } }
    }
    return { status: 200, body: { ok: true } }
  } catch (error) {
    console.error(`mysellos lead: webhook request failed (${error?.name || 'Error'})`)
    return { status: 502, body: { ok: false, error: MESSAGES.forward } }
  }
}

export async function handleLeadRequest({ method, contentType, origin, body, env, fetchImpl }) {
  if (method !== 'POST') return { status: 405, body: { ok: false, error: MESSAGES.method } }
  if (!originAllowed(origin)) return { status: 403, body: { ok: false, error: MESSAGES.origin } }
  if (!String(contentType || '').toLowerCase().includes('application/json')) {
    return { status: 415, body: { ok: false, error: MESSAGES.type } }
  }

  let data = body
  if (typeof data === 'string') {
    if (data.length > 8000) return { status: 413, body: { ok: false, error: MESSAGES.large } }
    try {
      data = JSON.parse(data || '')
    } catch {
      return { status: 400, body: { ok: false, error: MESSAGES.read } }
    }
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { status: 400, body: { ok: false, error: MESSAGES.read } }
  }
  return processLead(data, env, fetchImpl)
}
