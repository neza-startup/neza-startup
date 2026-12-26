const WHATSAPP_NUMBER = '527774447232'

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`
export const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Cuernavaca%20y%20CDMX'

export function whatsappUrl(message) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
}

export function planWhatsappUrl(plan) {
  return whatsappUrl(`Hola, me interesa el plan ${plan} de myPage.`)
}

export const PLAN_URLS = {
  'Básico': planWhatsappUrl('Básico'),
  Negocio: planWhatsappUrl('Negocio'),
  Pro: planWhatsappUrl('Pro'),
}
