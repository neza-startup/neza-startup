// Quote buttons have no destination in the Figma file.
// DrinkIn sends its contact CTA to https://www.nezastartup.com/#contact.
// mySellos sends its Spanish contact CTA to Neza's WhatsApp (the same
// number the main site uses). myReviews quotes are in Spanish, so they
// use that WhatsApp thread with a myReviews message.
export const WHATSAPP_URL = `https://wa.me/527774447232?text=${encodeURIComponent('Hola, quiero una tarjeta o stand myReviews para mi negocio.')}`
