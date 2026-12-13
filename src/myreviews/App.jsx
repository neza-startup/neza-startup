import { CHOOSE_WHATSAPP_URL, KIT_WHATSAPP_URL, PLACA_WHATSAPP_URL, STAND_WHATSAPP_URL, TARJETA_WHATSAPP_URL, WHATSAPP_URL } from './contact.js'
import { Card, Phone, Scaled, Stand } from './pieces.jsx'

const STEPS = [
  ['01', 'nfc', 'Acerca el celular o escanea el QR', 'Tu cliente toca la tarjeta con su celular (NFC) o escanea el QR con la cámara. Lo que le quede más a la mano.'],
  ['02', 'message', 'Deja su reseña', 'Se abre directo la página de reseñas de tu negocio en Google Maps. Pone sus estrellas, escribe un comentario y listo.'],
  ['03', 'pin', 'Tu negocio sube en Google Maps', 'Más reseñas recientes ayudan a que más gente te encuentre y te elija cuando busca cerca de ella.'],
]

const BENEFITS = [
  ['icon-star.svg', 'Más reseñas', 'Le pones el camino fácil a tus clientes: un toque y ya están escribiendo. Sin buscar tu negocio ni copiar links.'],
  ['icon-pin.svg', 'Mejor posición en Maps', 'Más reseñas, y más recientes, ayudan a que te encuentren y te elijan más fácil en Google Maps.'],
  ['icon-phone.svg', 'Sin apps', 'Funciona con el celular que ya traen: NFC o la cámara para el QR. No hay nada que descargar.'],
  ['icon-link.svg', 'Link editable, sin reimprimir', '¿Cambió tu link o abriste otra sucursal? Lo editas desde el panel y la misma tarjeta sigue funcionando.'],
  ['icon-chart.svg', 'Conteo de toques y escaneos', 'Mira cuántas veces tocan o escanean tu tarjeta, por día y por tarjeta, para saber qué sí funciona.'],
]

const VARIANTS = [
  ['classic', 'Tu Negocio', 'Clásica · blanca'],
  ['black', 'Barbería Don Beto', 'Premium · negra'],
  ['brand', 'Taquería El Güero', 'Con el color de tu marca'],
]

const BULLETS = [
  'Tus negocios y sus tarjetas',
  'Toques y escaneos por tarjeta',
  'Link de destino editable',
]

const STATS = [
  ['Toques', '2,622'],
  ['Escaneos', '1,201'],
  ['Tarjetas activas', '6'],
]

const ROWS = [
  ['Café La Esquina', '2', '1,284', '612'],
  ['Barbería Don Beto', '1', '436', '201'],
  ['Taquería El Güero', '3', '902', '388'],
]

const USES = [
  ['utensils', 'Restaurantes', 'En la mesa o en la caja: la reseña la dejan antes de irse.'],
  ['martini', 'Bares', 'Que se acuerden de ti con las luces prendidas: un toque y listo.'],
  ['coffee', 'Cafés', 'En el mostrador, junto a la terminal, con el cliente ya contento.'],
  ['scissors', 'Barberías', 'Cuando se ven el corte en el espejo es el mejor momento para pedirla.'],
  ['bag', 'Tiendas', 'En caja o en el aparador, sin presionar ni andar pidiendo.'],
  ['pin', 'Tours', 'Se la das al final del recorrido o la dejas en el punto de salida.'],
]

function StepIcon({ name }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }
  if (name === 'message') {
    return (
      <svg {...common}>
        <path d="M8.2 3.4h7.6c2.7 0 4.7 2 4.7 4.6v4.1c0 2.6-2 4.6-4.7 4.6h-1.7L12 20.6l-2.1-3.9H8.2c-2.7 0-4.7-2-4.7-4.6V8c0-2.6 2-4.6 4.7-4.6z" />
        <path fill="currentColor" stroke="none" d="M12 5.5 13.12 8.51 16.33 8.64 13.81 10.64 14.67 13.73 12 11.95 9.33 13.73 10.19 10.64 7.67 8.64 10.88 8.51Z" />
      </svg>
    )
  }
  if (name === 'nfc') {
    return (
      <svg {...common}>
        <rect x="3.15" y="3.6" width="9" height="16.8" rx="2" />
        <path d="M14.7 8.7a3.6 3.6 0 0 1 0 6.6" />
        <path d="M17.35 6.5a6.6 6.6 0 0 1 0 11" />
        <path d="M20.05 4.4a9.5 9.5 0 0 1 0 15.2" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path d="M12 20.7c0 0-6.05-5.05-6.05-9.9a6.05 6.05 0 1 1 12.1 0c0 4.85-6.05 9.9-6.05 9.9z" />
      <circle cx="12" cy="10.8" r="2.05" />
    </svg>
  )
}

function UseIcon({ name }) {
  const paths = {
    utensils: (
      <>
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
      </>
    ),
    martini: (
      <>
        <path d="M8 22h8" />
        <path d="M12 11v11" />
        <path d="m19 3-7 8-7-8Z" />
      </>
    ),
    coffee: (
      <>
        <path d="M10 2v2" />
        <path d="M14 2v2" />
        <path d="M6 2v2" />
        <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
      </>
    ),
    scissors: (
      <>
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M8.12 8.12 12 12" />
        <path d="M20 4 8.12 15.88" />
        <path d="M14.8 14.8 20 20" />
      </>
    ),
    bag: (
      <>
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

const PLANS = [
  {
    product: 'tarjeta',
    src: '/myreviews/precios/tarjeta.svg',
    width: 144,
    height: 218,
    title: 'Tarjeta NFC + QR',
    body: 'Tamaño tarjeta de crédito. La dejas en el mostrador, la caja o la entregas en mano.',
    price: '$349',
    items: ['NFC por un lado, QR por el otro', 'Personalizada con tu nombre y colores', 'Link editable desde el panel'],
    button: 'Quiero mi tarjeta',
    href: TARJETA_WHATSAPP_URL,
  },
  {
    product: 'placa',
    src: '/myreviews/precios/placa.svg',
    width: 217,
    height: 217,
    title: 'Placa adherible',
    body: 'Pégala en la puerta, el mostrador, la vitrina o la mesa. Siempre lista para recibir reseñas.',
    price: '$449',
    items: ['Se pega en cualquier superficie', 'NFC + QR de respaldo', 'Personalizada con tu marca'],
    button: 'Quiero mi placa',
    href: PLACA_WHATSAPP_URL,
  },
  {
    product: 'stand',
    src: '/myreviews/precios/stand.svg',
    width: 146,
    height: 200,
    title: 'Stand de mostrador',
    body: 'Acrílico vertical para mesas y barras. Se ve de lejos y siempre está a la mano.',
    price: '$549',
    items: ['Misma tecnología NFC + QR', 'Personalizado con tu marca', 'Ideal para mesas, barras y recepción'],
    button: 'Quiero mi stand',
    href: STAND_WHATSAPP_URL,
  },
]

const COMPARE = [
  ['Tu logo, colores y diseño a la medida', 'yes', 'no'],
  ['Cambia el enlace cuando quieras, sin reimprimir', 'yes', 'no'],
  ['Atención en persona en Cuernavaca y CDMX', 'yes', 'no'],
  ['Entrega en Cuernavaca y CDMX', 'yes', 'dash'],
  ['Funciona con un toque (NFC)', 'yes', 'yes'],
  ['Código QR para celulares sin NFC', 'yes', 'yes'],
  ['Estadísticas de toques y escaneos', 'yes', 'no'],
]

const COMPARE_MARKS = {
  yes: ['/myreviews/icon-check-circle-clean.svg', 'Sí'],
  no: ['/myreviews/icon-cross-circle-clean.svg', 'No'],
  dash: ['/myreviews/icon-dash-clean.svg', 'Sin dato'],
}

const HOY_STEPS = [
  ['hoy', '/myreviews/hoy-smile.svg', 'Cliente feliz', 'Sale contento de tu negocio.'],
  ['hoy', '/myreviews/hoy-exit.svg', 'Se va del local', 'Pedirle una reseña en persona se siente incómodo.'],
  ['hoy', '/myreviews/hoy-clock.svg', 'Se le olvida', 'Y la reseña nunca llega.'],
  ['amber', '/myreviews/hoy-amber-minus.svg', '0 reseñas nuevas', 'Tu competencia con más reseñas se lleva la confianza.'],
]

const MR_STEPS = [
  ['mr', '/myreviews/mr-smile.svg', 'Cliente feliz', 'Lo invitas a reseñar mientras la experiencia está fresca.'],
  ['mr', '/myreviews/mr-tap.svg', 'Acerca su celular a la tarjeta', 'Un toque o escanea el QR, sin apps ni cuentas.'],
  ['mr', '/myreviews/mr-pin.svg', 'Abre tu perfil de Google', 'Llega directo a dejar su reseña.'],
  ['done', '/myreviews/mr-blue-star.svg', 'Reseña publicada ⭐', 'Más reseñas, más confianza y destacas en Google Maps.'],
]

const BANNER_PRODUCTS = [
  ['tarjeta', '/myreviews/banner-tarjeta.svg', 'Tarjeta'],
  ['stand', '/myreviews/banner-stand.svg', 'Stand'],
  ['placa', '/myreviews/banner-placa.svg', 'Placa'],
]

const FAQS = [
  ['¿Mis clientes necesitan una app?', 'Para nada. Acercan el celular (NFC) o escanean el QR con la cámara y se abre directo la página de reseñas de tu negocio en Google Maps.'],
  ['¿Qué pasa si cambio mi link o abro otra sucursal?', 'Lo cambias desde tu panel y la misma tarjeta te sigue sirviendo. No hay que reimprimir nada.'],
  ['¿Funciona en todos los celulares?', 'La mayoría de los celulares actuales leen NFC y todos pueden escanear el QR, así que siempre hay una forma de llegar.'],
  ['¿Cuánto cuesta y en cuánto tiempo la tengo?', 'Cada tarjeta y stand es personalizado, así que cotizamos según tu negocio. Escríbenos y te decimos precio y tiempos.'],
]

function QuoteLink({ className, children, href = WHATSAPP_URL }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function CompareMark({ kind }) {
  const [src, alt] = COMPARE_MARKS[kind]
  return <img className="compare-mark" src={src} alt={alt} width="36" height="36" />
}

function JourneySteps({ steps, connector }) {
  return (
    <div className="journey-timeline">
      {steps.map(([tone, icon, title, body], index) => (
        <div className="journey-step" data-tone={tone} key={title}>
          <div className="journey-rail">
            <span className="journey-icon" data-tone={tone}>
              <span><img src={icon} alt="" width="22" height="22" /></span>
            </span>
            {index < steps.length - 1 && <span className={`journey-connector ${connector}`} aria-hidden="true" />}
          </div>
          <div className="journey-copy">
            <strong>{title}</strong>
            <p>{body}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function Tag({ children }) {
  return <span className="tag">{children}</span>
}

function Header({ tag, title, sub }) {
  return (
    <div className="section-header">
      <Tag>{tag}</Tag>
      <h2>{title}</h2>
      <p className="sub">{sub}</p>
    </div>
  )
}

function Bullet({ children }) {
  return (
    <p className="bullet">
      <span className="dot" aria-hidden="true" />
      {children}
    </p>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <header className="nav" id="inicio">
        <div className="wrap nav-inner">
          <a className="logo" href="#inicio">
            <img src="/myreviews/logo-mark.svg" width="40" height="40" alt="" />
            <span className="wordmark">myReviews</span>
            <span className="logo-pill">by Neza Startup</span>
          </a>
          <nav className="nav-links" aria-label="Secciones">
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#beneficios">Beneficios</a>
            <a href="#formatos">Formatos</a>
            <a href="#preguntas">Preguntas</a>
          </nav>
          <QuoteLink className="btn btn-primary btn-nav">Pide tu tarjeta</QuoteLink>
        </div>
      </header>

      <main id="contenido">
        <section className="hero">
          <div className="wrap hero-inner">
            <Tag>NFC + QR · Para negocios en Cuernavaca y CDMX</Tag>
            <h1>
              <span className="line">Más reseñas en Google</span>
              <span className="line accent">con un solo toque</span>
            </h1>
            <p className="hero-sub">Tarjetas y stands de mesa personalizados para tu negocio. Tus clientes acercan el celular o escanean el QR y llegan directo a dejar su reseña en Google Maps.</p>
            <div className="cta-row">
              <QuoteLink className="btn btn-primary">Pide tu tarjeta</QuoteLink>
              <a className="btn btn-secondary" href="#como-funciona">Ver cómo funciona</a>
            </div>
            <p className="hero-note">Ejemplo ilustrativo · tarjeta, stand de mesa y la pantalla que ve tu cliente</p>
            <div className="hero-visual" aria-hidden="true">
              <img className="glow" src="/myreviews/hero-glow.svg" alt="" />
              <Phone />
              <Scaled className="at-card" scale="hero-card">
                <Card />
              </Scaled>
              <Scaled className="at-stand" scale="hero-stand">
                <Stand />
              </Scaled>
            </div>
          </div>
        </section>

        <section className="section" id="como-funciona">
          <div className="wrap stack">
            <Header
              tag="Cómo funciona"
              title="Así de fácil: tocar, reseñar, destacar"
              sub="Tres pasos y tu cliente ya te dejó su opinión, sin complicarse."
            />
            <div className="grid-3">
              {STEPS.map(([number, icon, title, body]) => (
                <article className="step" key={number}>
                  <div className="step-head">
                    <p className="num">{number}</p>
                    <span className="step-rule" aria-hidden="true"><i /><i /><i /><i /><i /></span>
                    <span className="step-chip" aria-hidden="true"><StepIcon name={icon} /></span>
                  </div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section tint" id="beneficios">
          <div className="wrap stack">
            <Header
              tag="Beneficios"
              title={<>Todo lo que necesitas para juntar <span className="break">reseñas</span></>}
              sub="Hecho para negocios locales que quieren crecer empezando con lo esencial."
            />
            <div className="benefits">
              <div className="grid-3">
                {BENEFITS.slice(0, 3).map(([icon, title, body]) => (
                  <article className="benefit" key={title}>
                    <span className="icon-bubble"><img src={`/myreviews/${icon}`} alt="" /></span>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </article>
                ))}
              </div>
              <div className="grid-2">
                {BENEFITS.slice(3).map(([icon, title, body]) => (
                  <article className="benefit" key={title}>
                    <span className="icon-bubble"><img src={`/myreviews/${icon}`} alt="" /></span>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="personalizada">
          <div className="wrap stack">
            <Header
              tag="Personalizada para tu negocio"
              title={<>Una tarjeta con tu marca, no una <span className="break">genérica</span></>}
              sub="Cada tarjeta y stand es personalizado: tu nombre, tus colores, tu link de reseñas y tu QR. Eliges el estilo que va con tu negocio."
            />
            <div className="variants">
              {VARIANTS.map(([theme, business, caption]) => (
                <figure className="variant" key={theme}>
                  <Scaled scale="variant">
                    <Card theme={theme} business={business} />
                  </Scaled>
                  <figcaption>
                    <p className="caption-title">{caption}</p>
                    <p className="caption-biz">{business}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section tint" id="panel">
          <div className="wrap panel-layout">
            <div className="panel-copy">
              <Tag>Tu panel</Tag>
              <h2>Todas tus tarjetas en un solo lugar</h2>
              <p>Entra a tu panel, mira cómo van tus tarjetas y cambia a dónde mandan, sin tocar la tarjeta física.</p>
              <div className="bullets">
                {BULLETS.map((item) => <Bullet key={item}>{item}</Bullet>)}
              </div>
              <QuoteLink className="btn btn-primary">Pide tu tarjeta</QuoteLink>
            </div>
            <div className="dashboard" aria-hidden="true">
              <div className="dash-top">
                <p className="dash-title">Panel myReviews</p>
              </div>
              <div className="stats">
                {STATS.map(([label, value]) => (
                  <div className="stat" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
              <div className="dash-cards">
                {ROWS.map(([name, cards, taps, scans]) => (
                  <div className="dash-card" key={name}>
                    <p>{name}</p>
                    <p>{cards} tarjetas · {taps} toques · {scans} escaneos</p>
                    <p>g.page/r/ejemplo</p>
                  </div>
                ))}
              </div>
              <div className="dash-scroll">
                <div className="dash-table">
                  <div className="dash-head">
                    <span className="col-negocio">NEGOCIO</span>
                    <span className="col-tarjetas">TARJETAS</span>
                    <span className="col-toques">TOQUES</span>
                    <span className="col-escaneos">ESCANEOS</span>
                    <span className="col-link">LINK DE DESTINO</span>
                  </div>
                  {ROWS.map(([name, cards, taps, scans]) => (
                    <div className="dash-row" key={name}>
                      <span className="col-negocio">{name}</span>
                      <span className="col-tarjetas">{cards}</span>
                      <span className="col-toques">{taps}</span>
                      <span className="col-escaneos">{scans}</span>
                      <span className="col-link">g.page/r/ejemplo</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="dest">
                <div>
                  <p className="dest-label">Link de destino · Café La Esquina</p>
                  <p className="dest-url">https://g.page/r/ejemplo/review</p>
                </div>
                <span className="edit-btn">Editar link</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="ideal">
          <div className="wrap stack">
            <Header
              tag="Ideal para"
              title="Si tienes clientes contentos, te sirve"
              sub="Negocios locales donde pedir una reseña a tiempo hace toda la diferencia."
            />
            <div className="grid-3">
              {USES.map(([icon, title, body]) => (
                <article className="usecase" key={title}>
                  <span className="usecase-icon" aria-hidden="true"><UseIcon name={icon} /></span>
                  <span className="accent-bar" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="te-suena">
          <div className="wrap stack journey-stack">
            <Header
              tag="¿TE SUENA?"
              title={<>Atiendes increíble… y nadie se entera <span className="break">en Google.</span></>}
              sub="Tus clientes se van contentos, pero sin una forma fácil de opinar, la reseña nunca llega."
            />
            <div className="journey">
              <article className="journey-card hoy">
                <header className="journey-head">
                  <h3>Hoy</h3>
                  <p>Lo que pasa casi siempre</p>
                </header>
                <JourneySteps steps={HOY_STEPS} connector="dashed" />
              </article>
              <img className="journey-badge" src="/myreviews/arrow-badge-clean.svg" alt="" width="56" height="56" />
              <article className="journey-card mr">
                <header className="journey-head">
                  <h3>Con myReviews</h3>
                  <p>La reseña pasa en el momento</p>
                </header>
                <JourneySteps steps={MR_STEPS} connector="solid" />
              </article>
            </div>
            <div className="journey-banner">
              <div className="journey-products">
                {BANNER_PRODUCTS.map(([name, src, label]) => (
                  <div className="journey-product" data-product={name} key={name}>
                    <span className="journey-visual"><img src={src} alt="" /></span>
                    <span className="journey-label">{label}</span>
                  </div>
                ))}
              </div>
              <div className="journey-banner-copy">
                <p className="journey-banner-title">Un toque, sin apps ni cuentas.</p>
                <p>Tu cliente reseña mientras la experiencia sigue fresca.</p>
                <a href="#formatos">Ver formatos →</a>
              </div>
            </div>
          </div>
        </section>

        <section className="section tint" id="formatos">
          <div className="wrap stack">
            <Header
              tag="Formatos"
              title="Elige cómo lo quieres en tu negocio"
              sub="Todos los formatos van personalizados con tu marca y se pagan una sola vez. El panel es de cobro mensual."
            />
            <div className="price-plans">
              {PLANS.map((plan) => (
                <article className="price-card" key={plan.title}>
                  <div className="price-visual" data-product={plan.product}>
                    <img src={plan.src} alt="" width={plan.width} height={plan.height} />
                  </div>
                  <div className="price-text">
                    <h3>{plan.title}</h3>
                    <p>{plan.body}</p>
                  </div>
                  <div className="price-block">
                    <p className="price-row">
                      <span className="price-num">{plan.price}</span>
                      <span className="price-mxn">MXN c/u</span>
                    </p>
                    <span className="price-pill">Pago único</span>
                  </div>
                  <div className="price-bullets">
                    {plan.items.map((item) => <Bullet key={item}>{item}</Bullet>)}
                  </div>
                  <div className="price-spacer" />
                  <QuoteLink className="btn btn-secondary price-btn" href={plan.href}>{plan.button}</QuoteLink>
                </article>
              ))}
            </div>
            <div className="price-pair">
              <article className="price-kit">
                <div className="price-kit-visual">
                  <img src="/myreviews/precios/kit.svg" alt="" width="330" height="230" />
                </div>
                <div className="price-kit-copy">
                  <div className="price-kit-pills">
                    <span className="price-pill price-pill-solid">Mejor valor</span>
                    <span className="price-pill price-pill-ghost">Pago único</span>
                  </div>
                  <div className="price-text">
                    <h3>Kit tarjeta + stand</h3>
                    <p>Llévate la tarjeta personalizada y el stand de mostrador juntos.</p>
                  </div>
                  <div className="price-kit-price">
                    <p className="price-row">
                      <span className="price-num price-num-lg">$799</span>
                      <span className="price-mxn">MXN</span>
                    </p>
                    <p className="price-kit-note">Por separado, la tarjeta y el stand suman $898 MXN.</p>
                  </div>
                  <QuoteLink className="btn btn-white price-kit-btn" href={KIT_WHATSAPP_URL}>Quiero el kit</QuoteLink>
                </div>
              </article>
              <article className="price-panel">
                <div className="price-text">
                  <h3>Panel myReviews</h3>
                  <p>Para ver tus tarjetas en un solo lugar y cambiar a dónde mandan.</p>
                </div>
                <div className="price-block">
                  <p className="price-row price-row-panel">
                    <span className="price-num">$149</span>
                    <span className="price-mxn">MXN /mes</span>
                  </p>
                  <span className="price-pill">Pago mensual</span>
                </div>
                <div className="price-bullets">
                  <Bullet>Tus negocios y sus tarjetas</Bullet>
                  <Bullet>Toques y escaneos por tarjeta</Bullet>
                  <Bullet>Link de destino editable</Bullet>
                </div>
              </article>
            </div>
            <div className="price-band">
              <div className="price-band-copy">
                <h3>¿No sabes cuál te conviene?</h3>
                <p>Escríbenos, cuéntanos de tu negocio y te ayudamos a elegir. Te atendemos en persona en Cuernavaca y CDMX.</p>
              </div>
              <QuoteLink className="btn btn-primary price-band-btn" href={CHOOSE_WHATSAPP_URL}>Escríbenos por WhatsApp</QuoteLink>
            </div>
            <p className="price-note">Precios en pesos mexicanos (MXN). Todos los formatos incluyen diseño personalizado con tu marca.</p>
          </div>
        </section>

        <section className="section tint" id="compara">
          <div className="wrap stack">
            <Header
              tag="COMPARA"
              title="Lo que te llevas con myReviews"
              sub="Muchas tarjetas tienen chip. Pocas se adaptan a tu negocio como la nuestra."
            />
            <div className="compare">
              <table>
                <caption>Comparación entre myReviews y una tarjeta genérica</caption>
                <colgroup>
                  <col className="label" />
                  <col className="mark" />
                  <col className="mark" />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col">Lo que incluye</th>
                    <th scope="col"><span className="compare-brand">myReviews</span></th>
                    <th scope="col">Tarjeta genérica</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map(([label, ours, theirs]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td><CompareMark kind={ours} /></td>
                      <td><CompareMark kind={theirs} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="compare-note">Tarjeta genérica = tarjetas NFC estándar, sin diseño personalizado ni panel. La entrega depende de cada proveedor.</p>
          </div>
        </section>

        <section className="section" id="preguntas">
          <div className="wrap stack">
            <Header
              tag="Preguntas frecuentes"
              title="Lo que más nos preguntan"
              sub="Si te queda otra duda, escríbenos y te ayudamos."
            />
            <div className="faq-list">
              {FAQS.map(([question, answer]) => (
                <article className="faq" key={question}>
                  <div className="faq-q">
                    <h3>{question}</h3>
                    <span className="plus" aria-hidden="true">+</span>
                  </div>
                  <p>{answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <div className="final-block">
              <h2>Pon myReviews en tu mostrador</h2>
              <p className="final-sub">Te hacemos tu tarjeta o stand personalizado, desde Cuernavaca y CDMX. Cuéntanos de tu negocio y te cotizamos.</p>
              <QuoteLink className="btn btn-white">Pide tu tarjeta</QuoteLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <p>myReviews by Neza Startup</p>
            <p>Cuernavaca · CDMX</p>
          </div>
          <a href="https://myreviews.nezastartup.com/">myreviews.nezastartup.com</a>
          <p className="footer-copy">© 2026 Neza Startup</p>
        </div>
      </footer>
    </>
  )
}
