import { handleLeadRequest, MESSAGES } from '../src/mysellos/lead.js'

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  try {
    const result = await handleLeadRequest({
      method: req.method,
      contentType: req.headers['content-type'],
      origin: req.headers.origin,
      body: req.body,
      env: process.env,
    })
    if (result.status === 405) res.setHeader('Allow', 'POST')
    res.status(result.status).json(result.body)
  } catch (error) {
    console.error(`mysellos lead: handler failed (${error?.name || 'Error'})`)
    res.status(500).json({ ok: false, error: MESSAGES.unavailable })
  }
}
