// Quote buttons have no destination in the Figma file.
// DrinkIn sends its contact CTA to https://www.nezastartup.com/#contact.
// mySellos sends its Spanish contact CTA to Neza's WhatsApp (the same
// number the main site uses). myReviews quotes are in Spanish, so they
// use that WhatsApp thread with a myReviews message.
const WHATSAPP_NUMBER = '527774447232'

export function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_URL = whatsappUrl('Hola, quiero una tarjeta o stand myReviews para mi negocio.')

export const PLACA_WHATSAPP_URL = whatsappUrl('Hola, quiero una placa adherible myReviews para mi negocio.')

export const TARJETA_WHATSAPP_URL = whatsappUrl('Hola, quiero una tarjeta NFC + QR myReviews para mi negocio.')

export const STAND_WHATSAPP_URL = whatsappUrl('Hola, quiero un stand de mostrador myReviews para mi negocio.')

export const KIT_WHATSAPP_URL = whatsappUrl('Hola, quiero el kit tarjeta + stand myReviews para mi negocio.')

export const CHOOSE_WHATSAPP_URL = whatsappUrl('Hola, no sé cuál formato myReviews me conviene. ¿Me ayudan a elegir?')
