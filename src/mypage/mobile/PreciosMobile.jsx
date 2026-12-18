import { useState } from 'react'
import { PLAN_URLS } from '../contact.js'

const checkDark = '/mypage/10-precios/fa-check--1741527f.svg'
const checkLight = '/mypage/09-comparacion/fa-check--083c4229.svg'

const PLANS = {
  basico: {
    name: 'Básico',
    blurb: 'Para empezar con tu link en bio personalizado.',
    price: '$129',
    once: '+ $499 pago único',
    dark: false,
    features: [
      'Links y redes en botones grandes',
      'Botón directo de WhatsApp',
      'Tus colores, logo y estilo',
      'Hecha a tu medida',
      'Lista para compartir en tu bio',
    ],
  },
  negocio: {
    name: 'Negocio',
    blurb: 'Para vender y recibir citas.',
    price: '$199',
    once: '+ $999 pago único',
    dark: true,
    badge: true,
    features: [
      'Todo lo del plan Básico',
      'Catálogo de productos o menú digital',
      'Agenda de citas',
      'Ubicación y horarios',
      'Reseñas en Google',
    ],
  },
  pro: {
    name: 'Pro',
    blurb: 'Para crecer con tu propia marca y dominio.',
    price: '$349',
    once: '+ $1,499 pago único',
    dark: false,
    features: [
      'Todo lo del plan Negocio',
      'Tu propio dominio',
      'Búsqueda y filtros',
      'Promociones y cupones',
      'Modo editor, reportes y analíticas',
    ],
  },
}

const TABS = [
  ['basico', 'Básico'],
  ['negocio', 'Negocio'],
  ['pro', 'Pro'],
]

export default function PreciosMobile() {
  const [id, setId] = useState('negocio')
  const plan = PLANS[id]
  return (
    <div className="mp-m-only mp-m-block">
      <header className="mp-m-head">
        <h2>Elige tu plan</h2>
        <p>Cada página es personalizada para tu negocio. Elige el plan que más te acomode.</p>
      </header>
      <div className="mp-m-toggle mp-m-plans" role="tablist" aria-label="Planes">
        {TABS.map(([key, label]) => (
          <button key={key} type="button" role="tab" aria-selected={id === key} className={id === key ? 'is-on' : ''} onClick={() => setId(key)}>
            {label}
          </button>
        ))}
      </div>
      <article className={plan.dark ? 'mp-m-plan is-dark' : 'mp-m-plan'}>
        {plan.badge ? <span className="mp-m-popular">Más popular</span> : null}
        <header>
          <h3 className="mp-m-nowrap">{plan.name}</h3>
          <p>{plan.blurb}</p>
        </header>
        <div className="mp-m-price">
          <span>desde</span>
          <p className="mp-m-nowrap"><strong>{plan.price}</strong><em>/mes</em></p>
          <span>{plan.once}</span>
        </div>
        <hr />
        <ul>
          {plan.features.map((feature) => (
            <li key={feature}>
              <span><img alt="" src={plan.dark ? checkDark : checkLight} /></span>
              {feature}
            </li>
          ))}
        </ul>
        <a className={plan.dark ? 'is-light' : 'is-dark'} href={PLAN_URLS[plan.name]} target="_blank" rel="noreferrer">
          ¡Quiero este plan!
        </a>
      </article>
      <p className="mp-m-note">Precios de referencia, te cotizamos según los requisitos y necesidades de tu negocio.</p>
    </div>
  )
}
