import { useEffect, useRef, useState } from 'react'
import { GoldStar, Icon, NezaStar, QrMark } from './icons.jsx'
import PresaleForm, { WHATSAPP_URL } from './PresaleForm.jsx'

const NAV = [
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#ejemplos', label: 'Ejemplos' },
]

const STEPS = [
  {
    title: 'Escanea el QR',
    body: 'Tu cliente escanea el código en tu mostrador. Sin descargar nada.',
  },
  {
    title: 'Junta sellos',
    body: 'Cada compra suma un sello en su tarjeta digital, directo en su celular.',
  },
  {
    title: 'Gana su premio',
    body: 'Al completar su tarjeta recibe su recompensa y empieza de nuevo.',
  },
]

const BENEFITS = [
  {
    icon: 'repeat',
    title: 'Clientes que regresan',
    body: 'Un motivo claro para volver a tu negocio cada semana.',
  },
  {
    icon: 'tag',
    title: 'Con tu marca',
    body: 'Colores, logo y premios personalizados para tu negocio.',
  },
  {
    icon: 'eye',
    title: 'Ve quién regresa',
    body: 'Panel simple con visitas, sellos y clientes activos.',
  },
  {
    icon: 'bell',
    title: 'Promos y recordatorios',
    body: 'Le llega directo a su celular: sellos, recompensas y los “te falta 1 sello”.',
  },
]

const EXAMPLES = [
  { name: 'Café Luna', reward: '8 sellos = 1 gratis', total: 8, filled: 4, theme: 'cafe' },
  { name: 'Barbería Norte', reward: '6 cortes = 1 gratis', total: 6, filled: 2, theme: 'barber' },
  { name: 'Tacos Doña Mary', reward: '10 órdenes = 1 gratis', total: 10, filled: 7, theme: 'tacos' },
  { name: 'Estética Bella', reward: '6 visitas = 20% off', total: 6, filled: 4, theme: 'beauty' },
]

function Stamps({ total, filled }) {
  return (
    <div className={total > 8 ? 'stamps dense' : 'stamps'} aria-hidden="true">
      {Array.from({ length: total }, (_, index) => (
        <span key={index} className={index < filled ? 'stamp on' : 'stamp'} />
      ))}
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)
  const firstLinkRef = useRef(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (open) {
      wasOpen.current = true
      firstLinkRef.current?.focus()
      return
    }
    if (wasOpen.current) buttonRef.current?.focus()
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="header" id="inicio">
      <div className="wrap header-inner">
        <a className="brand brand-lockup" href="#inicio">
          <NezaStar size={34} />
          <span className="brand-neza">Neza</span>
          <span className="brand-rule" aria-hidden="true" />
          <span className="brand-product">mySellos</span>
        </a>
        <div className="header-actions">
          <nav className={open ? 'nav open' : 'nav'} id="site-menu" aria-label="Secciones">
            {NAV.map((item, index) => (
              <a key={item.href} href={item.href} onClick={close} ref={index === 0 ? firstLinkRef : undefined}>
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
            ref={buttonRef}
          >
            <Icon name={open ? 'close' : 'menu'} />
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
          <a className="btn btn-primary btn-nav" href="#preventa">Prueba gratis</a>
        </div>
      </div>
    </header>
  )
}

function HeroStamp({ filled }) {
  if (!filled) return <span className="hero-stamp empty" />
  return (
    <span className="hero-stamp filled">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#f5c400" d="M12 1.6 14.9 8.4 22.2 9.1 16.6 14.1 18.4 21.3 12 17.4 5.6 21.3 7.4 14.1 1.8 9.1 9.1 8.4 12 1.6Z" />
      </svg>
    </span>
  )
}

function Phone() {
  const filled = 7
  return (
    <div className="phone-wrap">
      <div className="phone" aria-hidden="true">
        <div className="phone-screen">
          <p className="phone-hello">Hola, Ana</p>
          <p className="phone-title">Tu tarjeta</p>
          <article className="pass">
            <div className="pass-top">
              <h3>Café Luna</h3>
              <p>7 / 10</p>
            </div>
            <div className="stamp-grid">
              {Array.from({ length: 10 }, (_, index) => (
                <HeroStamp key={index} filled={index < filled} />
              ))}
            </div>
            <p className="pass-note">¡3 sellos más y tu café es gratis!</p>
          </article>
          <div className="sheet qr-sheet">
            <div className="qr-box">
              <QrMark />
            </div>
            <p>
              <strong>Muestra tu QR</strong>
              <span>y suma un sello en caja</span>
            </p>
          </div>
          <p className="sheet reward-sheet">Recompensa: café gratis</p>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">
                <GoldStar size={14} />
                <strong>mySellos</strong>
                <span className="sep" aria-hidden="true">·</span>
                <span>Tarjetas de lealtad digitales</span>
                <span className="preventa-chip">Preventa</span>
              </p>
              <h1>
                <span>Haz que tus</span>
                <span>clientes regresen.</span>
              </h1>
              <p className="lede">Para cafeterías, taquerías, panaderías, barberías, restaurantes y negocios locales.</p>
              <p className="hero-body">Olvídate de las tarjetas de papel que se pierden. Tus clientes juntan sellos desde su celular y tú ves quién regresa y cuándo. Todo personalizado con tu marca.</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#preventa">Quiero mi tarjeta</a>
                <a className="btn btn-ghost" href="#como-funciona">Ver cómo funciona</a>
              </div>
              <p className="fine">
                Sin app que descargar
                <span aria-hidden="true"> · </span>
                Compatible con Apple Wallet y Google Wallet
                <span aria-hidden="true"> · </span>
                Precio regular $229 MXN/mes
              </p>
            </div>
            <Phone />
          </div>
        </section>

        <section className="section band" id="como-funciona">
          <div className="wrap">
            <div className="section-head">
              <p className="section-pill"><GoldStar size={16} />Cómo funciona</p>
              <h2>Tres pasos y listo.</h2>
            </div>
            <ol className="steps">
              {STEPS.map((step, index) => (
                <li key={step.title}>
                  <span className="step-num">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="beneficios">
          <div className="wrap">
            <div className="section-head">
              <p className="section-pill"><GoldStar size={16} />Beneficios</p>
              <h2>Más visitas, menos papel.</h2>
            </div>
            <ul className="benefits">
              {BENEFITS.map((benefit) => (
                <li key={benefit.title}>
                  <span className="benefit-icon"><Icon name={benefit.icon} size={20} /></span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section examples-section" id="ejemplos">
          <div className="wrap">
            <div className="section-head">
              <p className="section-pill"><GoldStar size={16} />Ejemplos</p>
              <h2>Una tarjeta para cada negocio.</h2>
            </div>
            <ul className="examples">
              {EXAMPLES.map((card) => (
                <li key={card.name} className={`pass-card ${card.theme}`}>
                  <h3>{card.name}</h3>
                  <p className="sr-only">{card.filled} de {card.total} sellos</p>
                  <Stamps total={card.total} filled={card.filled} />
                  <p className="pass-foot">
                    <span>{card.reward}</span>
                    <span className="counter">{card.filled}/{card.total}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PresaleForm />

        <section className="section cta-section" aria-labelledby="cierre">
          <div className="wrap">
            <div className="cta">
              <h2 id="cierre">¿Listo para que tus clientes regresen?</h2>
              <p>La consulta es gratis. Te hacemos tu tarjeta personalizada.</p>
              <a className="btn btn-light" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <a className="brand" href="https://www.nezastartup.com">
            <NezaStar />
            <span className="brand-neza">Neza</span>
          </a>
          <p>
            <a href="https://www.nezastartup.com">nezastartup.com</a>
            <span aria-hidden="true"> · </span>
            <a href="https://www.instagram.com/neza.startup/">@neza.startup</a>
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
